import { DOMParser, XMLSerializer } from "@xmldom/xmldom"
import {
  BlobReader,
  BlobWriter,
  Uint8ArrayWriter,
  ZipReader,
  ZipWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import type { Reply } from "../types"

const mime =
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
const manifest = "[Content_Types].xml"
const main = "ppt/presentation.xml"
const mib = 1024 ** 2

async function parse(entry: FileEntry) {
  const bytes = await entry.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  if (text.includes("<!DOCTYPE")) throw new Error("Unexpected DTD")
  return new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(text, "application/xml")
}

async function cleanManifest(entry: FileEntry, files: Map<string, FileEntry>) {
  const xml = await parse(entry)
  let presentation = false
  const pages = new Set<string>()
  const ns = "http://schemas.openxmlformats.org/package/2006/content-types"
  for (const node of Array.from(xml.getElementsByTagNameNS(ns, "Override"))) {
    const type = node.getAttribute("ContentType") ?? ""
    const path = node.getAttribute("PartName")?.slice(1) ?? ""
    if (path === main && type === mime + ".main+xml") presentation = true
    if (type.endsWith(".notesSlide+xml")) {
      if (!/^ppt\/notesSlides\/[^/]+\.xml$/.test(path) || !files.has(path))
        throw new Error("Unsupported notes page")
      pages.add(path)
      node.parentNode!.removeChild(node)
    }
  }
  if (!presentation) throw new Error("Expected PPTX")
  for (const path of files.keys()) {
    if (/^ppt\/notesSlides\/[^/]+\.xml$/i.test(path) && !pages.has(path))
      throw new Error("Undeclared notes page")
  }
  return { xml, removed: pages.size }
}

async function cleanReferences(entry: FileEntry) {
  const xml = await parse(entry)
  if (entry.filename === "docProps/app.xml") {
    const count = xml.getElementsByTagNameNS("*", "Notes").item(0)
    if (!count) return
    count.textContent = "0"
    return xml
  }
  const links = Array.from(
    xml.getElementsByTagNameNS("*", "Relationship")
  ).filter((node) => node.getAttribute("Type")?.endsWith("/notesSlide"))
  for (const link of links) link.parentNode!.removeChild(link)
  return links.length ? xml : undefined
}

export async function removeNotes(file: File): Promise<Reply> {
  if (!/\.pptx$/i.test(file.name)) return "failed"
  if (file.size > 256 * mib) return "limit"
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const files = new Map<string, FileEntry>()
    const names = new Set<string>()
    let xmlSize = 0
    for await (const entry of reader.getEntriesGenerator()) {
      if (entry.directory) continue
      const path = entry.filename
      const name = path.toLowerCase()
      if (
        entry.encrypted ||
        names.has(name) ||
        /(^|\/)\.\.?\/|^\/|\\|^_xmlsignatures\/|vbaproject\.bin$/i.test(path)
      )
        return "failed"
      names.add(name)
      if (names.size > 50000) return "limit"
      if (
        [manifest, main, "docProps/app.xml"].includes(path) ||
        path.endsWith(".rels")
      ) {
        xmlSize += entry.uncompressedSize
        if (entry.uncompressedSize > 8 * mib || xmlSize > 64 * mib)
          return "limit"
      }
      files.set(path, entry)
    }
    const types = files.get(manifest)
    const deck = files.get(main)
    if (
      !types ||
      !deck ||
      !files.has("_rels/.rels") ||
      (await parse(deck)).documentElement?.localName !== "presentation"
    )
      return "failed"
    const { xml, removed } = await cleanManifest(types, files)
    if (!removed) return "empty"

    const writer = new ZipWriter(new BlobWriter(mime), { useWebWorkers: false })
    for (const [path, entry] of files) {
      if (path.startsWith("ppt/notesSlides/")) continue
      const edited =
        path === manifest
          ? xml
          : path.endsWith(".rels") || path === "docProps/app.xml"
            ? await cleanReferences(entry)
            : undefined
      if (edited) {
        const body = new XMLSerializer().serializeToString(edited)
        await writer.add(path, new BlobReader(new Blob([body])), {
          dataDescriptor: false,
          bufferedWrite: true,
        })
      } else {
        // Keep slide XML and media compressed and byte-for-byte intact.
        const raw = await entry.getData(new BlobWriter(), { passThrough: true })
        await writer.add(path, new BlobReader(raw), {
          entry,
          passThrough: true,
        })
      }
    }
    return { blob: await writer.close(), removed }
  } catch {
    return "failed"
  } finally {
    await reader.close()
  }
}
