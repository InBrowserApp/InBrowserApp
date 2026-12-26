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

async function parse(entry: FileEntry | undefined) {
  if (!entry) throw new Error("Missing PPTX part")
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

const relationships =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
const strictRelationships =
  "http://purl.oclc.org/ooxml/officeDocument/relationships"

async function internalLinks(entry: FileEntry | undefined, kind: string) {
  const xml = await parse(entry)
  return Array.from(
    xml.getElementsByTagNameNS(
      "http://schemas.openxmlformats.org/package/2006/relationships",
      "Relationship"
    )
  ).filter(
    (node) =>
      node.getAttribute("TargetMode") !== "External" &&
      [relationships, strictRelationships].some(
        (ns) => node.getAttribute("Type") === ns + "/" + kind
      )
  )
}

// Check the slide list without inflating slide contents or following external links.
async function validDeck(files: Map<string, FileEntry>) {
  const root = await internalLinks(files.get("_rels/.rels"), "officeDocument")
  if (
    root.length !== 1 ||
    root[0]?.getAttribute("Target")?.replace(/^\//, "") !== main
  )
    return false
  const deck = (await parse(files.get(main))).documentElement
  if (deck?.localName !== "presentation") return false
  const slides = Array.from(
    deck.getElementsByTagNameNS(deck.namespaceURI, "sldId")
  ).filter((node) => node.parentNode?.localName === "sldIdLst")
  if (!slides.length) return true
  const ids = new Set<string>()
  for (const link of await internalLinks(
    files.get("ppt/_rels/presentation.xml.rels"),
    "slide"
  )) {
    const id = link.getAttribute("Id")
    const target = link.getAttribute("Target")
    if (!id || !target || ids.has(id)) return false
    const path = target.startsWith("/") ? target.slice(1) : "ppt/" + target
    if (!files.has(path)) return false
    ids.add(id)
  }
  return slides.every((node) =>
    ids.has(
      node.getAttributeNS(relationships, "id") ??
        node.getAttributeNS(strictRelationships, "id") ??
        ""
    )
  )
}

async function cleanManifest(entry: FileEntry, files: Map<string, FileEntry>) {
  const xml = await parse(entry)
  let presentation = false
  const pages = new Set<string>()
  const ns = "http://schemas.openxmlformats.org/package/2006/content-types"
  for (const node of Array.from(xml.getElementsByTagNameNS(ns, "*"))) {
    const type = node.getAttribute("ContentType")?.trim().toLowerCase() ?? ""
    const path = node.getAttribute("PartName")?.slice(1) ?? ""
    if (type.includes("digital-signature")) throw new Error("Signed package")
    if (
      node.localName === "Override" &&
      path === main &&
      type === mime + ".main+xml"
    )
      presentation = true
    if (type.endsWith(".notesslide+xml")) {
      // A default declaration can cover arbitrary parts outside ppt/notesSlides.
      if (node.localName !== "Override")
        throw new Error("Unsupported notes declaration")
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
  const omit = new Set(pages)
  for (const path of pages)
    omit.add(
      path.replace("ppt/notesSlides/", "ppt/notesSlides/_rels/") + ".rels"
    )
  return { xml, removed: pages.size, omit }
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
    if (!types || !(await validDeck(files))) return "failed"
    const { xml, removed, omit } = await cleanManifest(types, files)
    if (!removed) return "empty"

    const writer = new ZipWriter(new BlobWriter(mime), { useWebWorkers: false })
    for (const [path, entry] of files) {
      if (omit.has(path)) continue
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
