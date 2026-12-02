import {
  BlobReader,
  Uint8ArrayWriter,
  ZipReader,
  type FileEntry,
} from "@zip.js/zip.js"

const fields = {
  invoiceNumber: ["InvoiceNo"],
  invoiceCode: ["InvoiceCode"],
  issueDate: ["IssueDate"],
  buyerName: ["Buyer", "BuyerName"],
  buyerTaxId: ["Buyer", "BuyerTaxID"],
  sellerName: ["Seller", "SellerName"],
  sellerTaxId: ["Seller", "SellerTaxID"],
  netAmount: ["TaxExclusiveTotalAmount"],
  taxAmount: ["TaxTotalAmount"],
  totalAmount: ["TaxInclusiveTotalAmount"],
} as const

export type InvoiceDetails = Partial<Record<keyof typeof fields, string>>

type Part = { path: string; root: Element }
type ReadPart = (path: string, source?: string) => Promise<Part>
const archiveOrigin = "https://ofd-package.invalid"
const invoiceNamespace =
  /^http:\/\/www\.edrm\.org\.cn\/schema\/e-invoice\/(?:2016|2019)$/

class InvoiceReadError extends Error {
  constructor(readonly kind: "invalid" | "unsupported") {
    super(kind)
  }
}

const children = (
  parent: Element | undefined,
  name: string,
  namespace = parent?.namespaceURI
) =>
  Array.from(parent?.children ?? []).filter(
    (node) => node.localName === name && node.namespaceURI === namespace
  )

function single<T>(items: T[]) {
  if (items.length > 1) throw new InvoiceReadError("invalid")
  return items[0]
}

const child = (
  parent: Element | undefined,
  name: string,
  namespace = parent?.namespaceURI
) => single(children(parent, name, namespace))

function scalar(element?: Element) {
  if (element?.childElementCount) throw new InvoiceReadError("invalid")
  return element?.textContent ?? ""
}

const text = (element?: Element) => scalar(element).trim()

function fieldNodes(root: Element, namespace = root.namespaceURI) {
  return Object.entries(fields).map(([key, path]) => {
    let node: Element | undefined = root
    for (const name of path) node = child(node, name, namespace)
    return [key, node] as const
  })
}

function readDetails(nodes: ReturnType<typeof fieldNodes>, value: typeof text) {
  const details: InvoiceDetails = Object.fromEntries(
    nodes.map(([key, node]) => [key, value(node)]).filter(([, value]) => value)
  )
  return details.invoiceNumber &&
    /^(?:[0-9]{8}|[0-9]{20})$/.test(details.invoiceNumber) &&
    details.issueDate &&
    isIssueDate(details.issueDate) &&
    details.totalAmount &&
    isAmount(details.totalAmount)
    ? details
    : undefined
}

function isIssueDate(value: string) {
  return /^(?:[0-9]{8}|[0-9]{4}(?:[-/.][0-9]{1,2}){2}|[0-9]{4}年[0-9]{1,2}月[0-9]{1,2}日)$/.test(
    value.replace(/\s/g, "")
  )
}

function isAmount(value: string) {
  const plain = value.replace(/\s/g, "").replace(/^([+-]?)[¥￥]/, "$1")
  return /^[+-]?(?:[0-9]+|[0-9]{1,3}(?:[,，][0-9]{3})+)(?:\.[0-9]+)?$/.test(
    plain
  )
}

function packagePath(location: string, source: string) {
  if (!location) throw new InvoiceReadError("invalid")
  const url = new URL(location, `${archiveOrigin}/${source}`)
  if (
    url.origin !== archiveOrigin ||
    url.search ||
    url.hash ||
    location.includes("\\")
  )
    throw new InvoiceReadError("invalid")

  return decodeURI(url.pathname.slice(1))
}

async function readXml(entry: FileEntry) {
  if (entry.uncompressedSize > 16 * 1024 * 1024)
    throw new InvoiceReadError("invalid")

  const data = await entry.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const encoding =
    data[0] === 255 && data[1] === 254
      ? "utf-16le"
      : data[0] === 254 && data[1] === 255
        ? "utf-16be"
        : "utf-8"
  const source = new TextDecoder(encoding, { fatal: true }).decode(data)
  if (/<!DOCTYPE|<!ENTITY/i.test(source)) throw new InvoiceReadError("invalid")
  const xml = new DOMParser().parseFromString(source, "application/xml")
  if (xml.getElementsByTagName("parsererror").length)
    throw new InvoiceReadError("invalid")
  return xml.documentElement
}

async function attachmentDetails(read: ReadPart, document: Part) {
  const location = text(child(document.root, "Attachments"))
  if (!location) return

  const list = await read(location, document.path)
  const path = single(
    children(list.root, "Attachment").flatMap((entry) => {
      const path = text(child(entry, "FileLoc"))
      const declared =
        entry.getAttribute("Name") === "original_invoice" &&
        entry.getAttribute("Format")?.toLowerCase() === "xml"
      return declared || /(?:^|\/)original_invoice\.xml$/i.test(path)
        ? [path]
        : []
    })
  )
  if (!path) return
  const { root } = await read(path, list.path)
  if (root.localName !== "eInvoice") return
  // Older producers leave eInvoice unqualified and namespace its fields.
  const number = single(
    Array.from(root.children).filter(
      (node) =>
        node.localName === "InvoiceNo" &&
        (node.namespaceURI === null || invoiceNamespace.test(node.namespaceURI))
    )
  )
  if (!number) return
  return readDetails(fieldNodes(root, number.namespaceURI), text)
}

async function tagDetails(read: ReadPart, document: Part) {
  const location = text(child(document.root, "CustomTags"))
  if (!location) return

  const list = await read(location, document.path)
  const entry = single(
    children(list.root, "CustomTag").filter(
      (node) => node.getAttribute("TypeID") === "root"
    )
  )
  const tagPath = text(child(entry, "FileLoc"))
  if (!tagPath) return
  const { root } = await read(tagPath, list.path)
  if (root.localName !== "root") return

  const nodes = fieldNodes(root)
  const refs = nodes.flatMap(([, node]) => children(node, "ObjectRef"))
  const pageIds = new Set(refs.map((ref) => ref.getAttribute("PageRef")))
  const keys = new Set(refs.map(referenceKey))
  const pages = children(child(document.root, "Pages"), "Page")
  const values = new Map<string, string>()
  for (const pageId of pageIds) {
    if (!pageId) continue
    const page = single(
      pages.filter((node) => node.getAttribute("ID") === pageId)
    )
    if (!page) continue
    const { root } = await read(
      page.getAttribute("BaseLoc") ?? "",
      document.path
    )
    if (
      root.localName !== "Page" ||
      root.namespaceURI !== document.root.namespaceURI
    )
      throw new InvoiceReadError("invalid")
    for (const object of root.getElementsByTagNameNS(
      root.namespaceURI,
      "TextObject"
    )) {
      const key = `${pageId}:${object.getAttribute("ID")}`
      if (!keys.has(key)) continue
      if (values.has(key)) throw new InvoiceReadError("invalid")
      const value = children(object, "TextCode").map(scalar).join("")
      values.set(key, value)
    }
  }

  return readDetails(nodes, (node) => {
    const parts = children(node, "ObjectRef").map((ref) =>
      values.get(referenceKey(ref))
    )
    return parts.every((part) => part) ? parts.join("").trim() : ""
  })
}

function referenceKey(ref: Element) {
  return `${ref.getAttribute("PageRef")}:${text(ref)}`
}

export async function extractInvoiceDetails(
  file: File
): Promise<InvoiceDetails> {
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const entries = new Map<string, FileEntry | null>()
    for (const entry of await reader.getEntries()) {
      if (entry.directory) continue
      entries.set(entry.filename, entries.has(entry.filename) ? null : entry)
    }
    const read: ReadPart = async (location, source = "") => {
      const path = packagePath(location, source)
      const entry = entries.get(path)
      if (!entry) throw new InvoiceReadError("invalid")
      return { path, root: await readXml(entry) }
    }
    const { root } = await read("OFD.xml")
    if (root.localName !== "OFD") throw new InvoiceReadError("invalid")
    const bodies = children(root, "DocBody")
    if (bodies.length !== 1) throw new InvoiceReadError("unsupported")
    const location = text(child(bodies[0], "DocRoot"))
    if (!location) throw new InvoiceReadError("invalid")
    const document = await read(location)
    if (document.root.localName !== "Document")
      throw new InvoiceReadError("invalid")

    const details =
      (await attachmentDetails(read, document)) ??
      (await tagDetails(read, document))
    if (!details) throw new InvoiceReadError("unsupported")
    return details
  } catch (error) {
    if (error instanceof InvoiceReadError) throw error
    throw new InvoiceReadError("invalid")
  } finally {
    await reader.close()
  }
}
