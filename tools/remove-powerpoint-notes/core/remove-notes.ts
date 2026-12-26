import { DOMParser, XMLSerializer, type Document } from "@xmldom/xmldom"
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
const notesType =
  "application/vnd.openxmlformats-officedocument.presentationml.notesslide+xml"
const manifest = "[Content_Types].xml"
const main = "ppt/presentation.xml"
const mib = 1024 ** 2

async function parse(entry: FileEntry | undefined) {
  if (!entry) throw new Error("Missing PPTX part")
  const bytes = await entry.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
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

function officeLinks(xml: Document, kind: string) {
  return Array.from(
    xml.getElementsByTagNameNS(
      "http://schemas.openxmlformats.org/package/2006/relationships",
      "Relationship"
    )
  ).filter((node) =>
    [relationships, strictRelationships].some(
      (ns) => node.getAttribute("Type") === ns + "/" + kind
    )
  )
}

async function internalLinks(entry: FileEntry | undefined, kind: string) {
  return officeLinks(await parse(entry), kind).filter(
    (node) => node.getAttribute("TargetMode") !== "External"
  )
}

function resolvePart(target: string, owner = "") {
  const origin = "https://pptx.invalid"
  const url = new URL(target, origin + "/" + owner)
  if (url.origin !== origin || url.search || url.hash)
    throw new Error("Invalid part reference")
  return decodeURIComponent(url.pathname.slice(1))
}

// Check the slide list without inflating slide contents or following external links.
async function validDeck(files: Map<string, FileEntry>, omit: Set<string>) {
  const root = await internalLinks(files.get("_rels/.rels"), "officeDocument")
  if (
    root.length !== 1 ||
    resolvePart(root[0]?.getAttribute("Target") ?? "") !== main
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
    const path = resolvePart(target, main)
    if (omit.has(path) || !files.has(path)) return false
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
    if (type.includes("digital-signature")) throw new Error("Signed package")
    if (node.localName === "Default" && type === notesType)
      throw new Error("Unsupported default notes declaration")
    if (node.localName !== "Override") continue
    const partName = node.getAttribute("PartName")
    if (!type || !partName?.startsWith("/"))
      throw new Error("Invalid part declaration")
    const path = partName.slice(1)
    if (path === main && type === mime + ".main+xml") presentation = true
    if (type === notesType) {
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

async function cleanReferences(entry: FileEntry, omit: Set<string>) {
  const xml = await parse(entry)
  if (entry.filename === "docProps/app.xml") {
    const count = xml.getElementsByTagNameNS("*", "Notes").item(0)
    if (!count) return
    count.textContent = "0"
    return xml
  }
  const links = officeLinks(xml, "notesSlide")
  for (const link of links) {
    // Relationship targets are relative to the source part, not its _rels directory.
    const source = entry.filename.replace(/(^|\/)_rels\//, "$1")
    const target = link.getAttribute("Target")
    if (!target || !omit.has(resolvePart(target, source)))
      throw new Error("Unaccounted notes page")
    link.parentNode!.removeChild(link)
  }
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
    if (!types) return "failed"
    const { xml, removed, omit } = await cleanManifest(types, files)
    if (!(await validDeck(files, omit))) return "failed"
    if (!removed) {
      // A missing declaration does not guarantee that slides have no notes.
      for (const [path, entry] of files) {
        if (path.endsWith(".rels")) await cleanReferences(entry, omit)
      }
      return "empty"
    }

    const writer = new ZipWriter(new BlobWriter(mime), { useWebWorkers: false })
    for (const [path, entry] of files) {
      if (omit.has(path)) continue
      const edited =
        path === manifest
          ? xml
          : path.endsWith(".rels") || path === "docProps/app.xml"
            ? await cleanReferences(entry, omit)
            : undefined
      if (edited) {
        // Blob encodes text as UTF-8, the default for XML without a declaration.
        if (edited.firstChild?.nodeName === "xml")
          edited.removeChild(edited.firstChild)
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
