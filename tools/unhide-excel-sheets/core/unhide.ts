import { DOMParser, XMLSerializer } from "@xmldom/xmldom"
import {
  BlobReader,
  BlobWriter,
  Uint8ArrayWriter,
  ZipReader,
  ZipWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import type { HiddenSheet, Reply } from "../types"

const mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
const main = "xl/workbook.xml"
const manifest = "[Content_Types].xml"
const root = "_rels/.rels"
const rels = "xl/_rels/workbook.xml.rels"
const metadata = new Set([main, manifest, root, rels])
const mib = 1024 ** 2
const office =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
const strict = "http://purl.oclc.org/ooxml/officeDocument/relationships"

async function parse(entry: FileEntry | undefined) {
  if (!entry) throw new Error("Missing workbook part")
  const bytes = await entry.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const xml = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  if (xml.includes("<!DOCTYPE")) throw new Error("Unexpected DTD")
  return new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(xml, "application/xml")
}

async function links(entry: FileEntry | undefined) {
  const xml = await parse(entry)
  return Array.from(
    xml.getElementsByTagNameNS(
      "http://schemas.openxmlformats.org/package/2006/relationships",
      "Relationship"
    )
  )
}

async function inspect(files: Map<string, FileEntry>) {
  const types = await parse(files.get(manifest))
  if (
    types.documentElement!.namespaceURI !==
      "http://schemas.openxmlformats.org/package/2006/content-types" ||
    types.documentElement!.localName !== "Types"
  )
    return "failed"
  const contentTypes = new Map<string, string>()
  for (const node of Array.from(types.documentElement!.children)) {
    const type = node.getAttribute("ContentType")
    if (
      !type ||
      /digital-signature|macroEnabled|vbaProject|macrosheet/i.test(type)
    )
      return "failed"
    const part = node.getAttribute("PartName")
    if (part) {
      if (contentTypes.has(part)) return "failed"
      contentTypes.set(part, type)
    }
  }
  if (contentTypes.get("/" + main) !== mime + ".main+xml") return "failed"
  const rootLinks = await links(files.get(root))
  if (
    rootLinks.some((node) =>
      node.getAttribute("Type")?.endsWith("/digital-signature/origin")
    )
  )
    return "failed"
  const roots = rootLinks.filter((node) =>
    [office, strict].some(
      (ns) => node.getAttribute("Type") === ns + "/officeDocument"
    )
  )
  if (
    roots.length !== 1 ||
    ![main, "/" + main].includes(roots[0]?.getAttribute("Target") ?? "") ||
    roots[0]?.getAttribute("TargetMode") === "External"
  )
    return "failed"

  const xml = await parse(files.get(main))
  const workbook = xml.documentElement!
  const ns = workbook.namespaceURI
  if (
    workbook.localName !== "workbook" ||
    (ns !== "http://schemas.openxmlformats.org/spreadsheetml/2006/main" &&
      ns !== "http://purl.oclc.org/ooxml/spreadsheetml/main")
  )
    return "failed"
  const children = Array.from(workbook.children).filter(
    (node) => node.namespaceURI === ns
  )
  for (const node of children.filter(
    (node) => node.localName === "workbookProtection"
  )) {
    const lock = node.getAttribute("lockStructure")
    if (lock !== null && !["0", "false"].includes(lock.trim()))
      return "protected"
  }

  const targets = new Map<string, string>()
  for (const link of await links(files.get(rels))) {
    const id = link.getAttribute("Id")
    const path = link.getAttribute("Target")
    const type = link.getAttribute("Type")
    if (!id || !path || link.getAttribute("TargetMode") === "External") continue
    const kind = ["worksheet", "chartsheet"].find((kind) =>
      [office, strict].some((prefix) => type === prefix + "/" + kind)
    )
    if (!kind) continue
    const url = new URL(path, "https://xlsx.invalid/" + main)
    const part = decodeURIComponent(url.pathname)
    if (
      url.origin !== "https://xlsx.invalid" ||
      targets.has(id) ||
      contentTypes.get(part) !==
        "application/vnd.openxmlformats-officedocument.spreadsheetml." +
          kind +
          "+xml"
    )
      return "failed"
    targets.set(id, part.slice(1))
  }
  const groups = children.filter((node) => node.localName === "sheets")
  if (groups.length !== 1) return "failed"
  const sheets: HiddenSheet[] = []
  const used = new Set<string>()
  const names = new Set<string>()
  for (const node of Array.from(groups[0]!.children)) {
    if (node.namespaceURI !== ns || node.localName !== "sheet") return "failed"
    const name = node.getAttribute("name")
    const id =
      node.getAttributeNS(office, "id") || node.getAttributeNS(strict, "id")
    const state = node.getAttribute("state")
    const target = id && targets.get(id)
    if (
      !name ||
      names.has(name.toLowerCase()) ||
      !target ||
      used.has(target) ||
      !files.has(target)
    )
      return "failed"
    names.add(name.toLowerCase())
    used.add(target)
    if (state === "hidden" || state === "veryHidden") {
      sheets.push({ name, state })
      node.setAttribute("state", "visible")
    } else if (state !== null && state !== "visible") return "failed"
  }
  if (!used.size) return "failed"
  if (!sheets.length) return "empty"
  return { sheets, body: new XMLSerializer().serializeToString(xml) }
}

export async function unhide(file: File): Promise<Reply> {
  if (!/\.xlsx$/i.test(file.name)) return "failed"
  if (file.size > 64 * mib) return "limit"
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const files = new Map<string, FileEntry>()
    const names = new Set<string>()
    let compressed = 0
    for await (const entry of reader.getEntriesGenerator()) {
      if (entry.directory) continue
      const path = entry.filename
      const name = path.toLowerCase()
      if (
        entry.encrypted ||
        names.has(name) ||
        /(^|\/)\.\.?\/|^\/|\\|^_xmlsignatures\/|vbaproject\.bin$|^xl\/macrosheets\//i.test(
          path
        )
      )
        return "failed"
      names.add(name)
      compressed += entry.compressedSize
      if (
        names.size > 10000 ||
        compressed > file.size ||
        (metadata.has(path) && entry.uncompressedSize > 4 * mib)
      )
        return "limit"
      files.set(path, entry)
    }
    const result = await inspect(files)
    if (typeof result === "string") return result
    const writer = new ZipWriter(new BlobWriter(mime), { useWebWorkers: false })
    for (const [path, entry] of files) {
      if (path === main) {
        await writer.add(path, new BlobReader(new Blob([result.body])), {
          dataDescriptor: false,
          bufferedWrite: true,
        })
      } else {
        // Keep worksheet data, drawings and all other parts compressed and intact.
        const raw = await entry.getData(new BlobWriter(), { passThrough: true })
        await writer.add(path, new BlobReader(raw), {
          entry,
          passThrough: true,
        })
      }
    }
    return { blob: await writer.close(), sheets: result.sheets }
  } catch {
    return "failed"
  } finally {
    await reader.close()
  }
}
