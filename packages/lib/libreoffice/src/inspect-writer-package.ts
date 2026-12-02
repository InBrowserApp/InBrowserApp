import { find, read } from "cfb"
import { unzipSync } from "fflate"
import { SaxesParser, type SaxesTagNS } from "saxes"

const odtMime = "application/vnd.oasis.opendocument.text"
const docxMain =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
const manifest = "META-INF/manifest.xml"
const manifestNs = "urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"
const drawingNs = "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"
const styleNs = "urn:oasis:names:tc:opendocument:xmlns:style:1.0"
const xlinkNs = "http://www.w3.org/1999/xlink"
const relationshipsNs =
  "http://schemas.openxmlformats.org/package/2006/relationships"
const contentTypesNs =
  "http://schemas.openxmlformats.org/package/2006/content-types"
const compoundSignature = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]
const packageOrigin = "https://document.invalid"

function attribute(tag: SaxesTagNS, local: string, uri = "") {
  return Object.values(tag.attributes).find(
    (item) => item.local === local && item.uri === uri
  )?.value
}

function readXml(
  bytes: Uint8Array | undefined,
  open: (tag: SaxesTagNS) => void
) {
  if (!bytes?.length) throw new Error("invalid")
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const parser = new SaxesParser({ xmlns: true })
  parser.on("doctype", () => {
    throw new Error("unsupported")
  })
  parser.on("opentag", open)
  parser.write(new TextDecoder(encoding, { fatal: true }).decode(bytes)).close()
}

function resolvePart(reference: string, owner = "") {
  const url = new URL(reference, packageOrigin + "/" + owner)
  if (url.origin !== packageOrigin || url.hash || url.search)
    throw new Error("unsupported")
  return decodeURIComponent(url.pathname.slice(1))
}

function inspectOdt(files: Record<string, Uint8Array>, names: Set<string>) {
  let rootMime = ""
  let missingMember = false
  readXml(files[manifest], (tag) => {
    if (tag.uri !== manifestNs) return
    if (tag.local === "encryption-data") throw new Error("protected")
    if (tag.local !== "file-entry") return
    const path = attribute(tag, "full-path", manifestNs)
    if (path === "/") rootMime = attribute(tag, "media-type", manifestNs) ?? ""
    else if (path && !path.endsWith("/") && !names.has(path))
      missingMember = true
  })
  if (rootMime !== odtMime || !files["content.xml"]?.length)
    throw new Error("invalid")
  if (
    files.mimetype &&
    new TextDecoder().decode(files.mimetype).trim() !== odtMime
  )
    throw new Error("invalid")
  if (missingMember) throw new Error("unsupported")

  function inspectImages(part: string) {
    readXml(files[part], (tag) => {
      const image =
        (tag.uri === drawingNs &&
          ["image", "fill-image"].includes(tag.local)) ||
        (tag.uri === styleNs && tag.local === "background-image")
      const href = image && attribute(tag, "href", xlinkNs)
      if (href && !names.has(resolvePart(href, part)))
        throw new Error("unsupported")
    })
  }
  inspectImages("content.xml")
  if (files["styles.xml"]) inspectImages("styles.xml")
}

function inspectDocx(files: Record<string, Uint8Array>, names: Set<string>) {
  if (!files["_rels/.rels"]) throw new Error("invalid")
  let main = ""
  for (const [part, bytes] of Object.entries(files)) {
    if (!part.endsWith(".rels")) continue
    const owner = part.replace(/(^|\/)_rels\/([^/]+)\.rels$/, "$1$2")
    readXml(bytes, (tag) => {
      if (tag.uri !== relationshipsNs || tag.local !== "Relationship") return
      const type = attribute(tag, "Type") ?? ""
      const target = attribute(tag, "Target")
      const external = attribute(tag, "TargetMode") === "External"
      if (part === "_rels/.rels" && type.endsWith("/officeDocument")) {
        if (!target || external || main) throw new Error("invalid")
        main = resolvePart(target)
      }
      if (
        type.endsWith("/image") &&
        (!target || external || !names.has(resolvePart(target, owner)))
      )
        throw new Error("unsupported")
    })
  }
  if (!main || !names.has(main)) throw new Error("invalid")

  let isDocument = false
  readXml(files["[Content_Types].xml"], (tag) => {
    if (
      tag.uri !== contentTypesNs ||
      attribute(tag, "ContentType") !== docxMain
    )
      return
    if (tag.local === "Override") {
      const part = attribute(tag, "PartName")
      if (part && resolvePart(part) === main) isDocument = true
    } else if (
      tag.local === "Default" &&
      main.endsWith("." + attribute(tag, "Extension"))
    ) {
      isDocument = true
    }
  })
  if (!isDocument) throw new Error("invalid")
}

export function inspectWriterPackage(
  input: ArrayBuffer,
  format: "odt" | "docx"
) {
  const bytes = new Uint8Array(input)
  if (
    format === "docx" &&
    compoundSignature.every((byte, index) => byte === bytes[index])
  ) {
    if (find(read(bytes, { type: "array" }), "/EncryptedPackage"))
      throw new Error("protected")
    throw new Error("invalid")
  }

  const names = new Set<string>()
  const files = unzipSync(bytes, {
    filter({ name, originalSize }) {
      if (originalSize) names.add(name)
      return format === "odt"
        ? [manifest, "mimetype", "content.xml", "styles.xml"].includes(name)
        : name === "[Content_Types].xml" || name.endsWith(".rels")
    },
  })
  if (format === "odt") inspectOdt(files, names)
  else inspectDocx(files, names)
}
