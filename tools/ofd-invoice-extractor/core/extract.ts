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

class InvoiceReadError extends Error {
  constructor(readonly kind: "invalid" | "unsupported") {
    super(kind)
  }
}

const children = (parent: Element | undefined, name: string) =>
  Array.from(parent?.children ?? []).filter((node) => node.localName === name)

const child = (parent: Element | undefined, name: string) =>
  children(parent, name)[0]

const text = (element?: Element) => element?.textContent?.trim() ?? ""

function fieldNodes(root: Element) {
  return Object.entries(fields).map(([key, path]) => {
    let node: Element | undefined = root
    for (const name of path) node = child(node, name)
    return [key, node] as const
  })
}

function readDetails(nodes: ReturnType<typeof fieldNodes>, value: typeof text) {
  const details: InvoiceDetails = Object.fromEntries(
    nodes.map(([key, node]) => [key, value(node)]).filter(([, value]) => value)
  )
  return details.invoiceNumber && details.issueDate && details.totalAmount
    ? details
    : undefined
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
  for (const entry of children(list.root, "Attachment")) {
    const path = text(child(entry, "FileLoc"))
    if (!/(?:^|\/)original_invoice\.xml$/i.test(path)) continue
    const { root } = await read(path, list.path)
    if (root.localName === "eInvoice")
      return readDetails(fieldNodes(root), text)
  }
  return undefined
}

async function tagDetails(read: ReadPart, document: Part) {
  const location = text(child(document.root, "CustomTags"))
  if (!location) return

  const list = await read(location, document.path)
  const entry = children(list.root, "CustomTag").find(
    (node) => node.getAttribute("TypeID") === "root"
  )
  const tagPath = text(child(entry, "FileLoc"))
  if (!tagPath) return
  const { root } = await read(tagPath, list.path)
  if (root.localName !== "root") return

  const nodes = fieldNodes(root)
  const pageIds = new Set(
    nodes.flatMap(([, node]) =>
      children(node, "ObjectRef").map((ref) => ref.getAttribute("PageRef"))
    )
  )
  const values = new Map<string, string>()
  for (const page of children(child(document.root, "Pages"), "Page")) {
    const pageId = page.getAttribute("ID")
    if (!pageIds.has(pageId)) continue
    const { root } = await read(
      page.getAttribute("BaseLoc") ?? "",
      document.path
    )
    for (const object of root.getElementsByTagNameNS(
      root.namespaceURI,
      "TextObject"
    )) {
      const value = children(object, "TextCode")
        .map((node) => node.textContent)
        .join("")
      values.set(`${pageId}:${object.getAttribute("ID")}`, value)
    }
  }

  return readDetails(nodes, (node) => {
    const parts = children(node, "ObjectRef").map((ref) =>
      values.get(`${ref.getAttribute("PageRef")}:${text(ref)}`)
    )
    return parts.every((part) => part !== undefined)
      ? parts.join("").trim()
      : ""
  })
}

export async function extractInvoiceDetails(
  file: File
): Promise<InvoiceDetails> {
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const entries = new Map(
      (await reader.getEntries())
        .filter((entry): entry is FileEntry => !entry.directory)
        .map((entry) => [entry.filename, entry])
    )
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
