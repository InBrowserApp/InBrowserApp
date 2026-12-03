import { find, read } from "cfb"
import { unzipSync } from "fflate"
import { SaxesParser, type SaxesTagNS } from "saxes"

const odfMime = {
  odt: "application/vnd.oasis.opendocument.text",
  odp: "application/vnd.oasis.opendocument.presentation",
}
const docxMain =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
const manifest = "META-INF/manifest.xml"
const manifestNs = "urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"
const drawingNs = "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"
const styleNs = "urn:oasis:names:tc:opendocument:xmlns:style:1.0"
const xlinkNs = "http://www.w3.org/1999/xlink"
const officeRelationships = new Set([
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  "http://purl.oclc.org/ooxml/officeDocument/relationships",
])
const drawingMl = new Set([
  "http://schemas.openxmlformats.org/drawingml/2006/main",
  "http://purl.oclc.org/ooxml/drawingml/main",
])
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

function inspectOdf(
  files: Record<string, Uint8Array>,
  names: Set<string>,
  mime: string
) {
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
  if (rootMime !== mime || !files["content.xml"]?.length)
    throw new Error("invalid")
  if (
    files.mimetype &&
    new TextDecoder().decode(files.mimetype).trim() !== mime
  )
    throw new Error("invalid")
  if (missingMember) throw new Error("unsupported")

  const images = new Set<string>()
  function inspectImages(part: string) {
    readXml(files[part], (tag) => {
      const image =
        (tag.uri === drawingNs &&
          ["image", "fill-image"].includes(tag.local)) ||
        (tag.uri === styleNs && tag.local === "background-image")
      const href = image && attribute(tag, "href", xlinkNs)
      if (href) images.add(resolvePart(href, part))
    })
  }
  inspectImages("content.xml")
  if (files["styles.xml"]) inspectImages("styles.xml")
  return images
}

type ImageRelationship = { target: string | undefined; external: boolean }

function inspectDocx(
  bytes: Uint8Array,
  files: Record<string, Uint8Array>,
  names: Set<string>
) {
  if (!files["_rels/.rels"]) throw new Error("invalid")
  let main = ""
  const imageRelationships = new Map<string, Map<string, ImageRelationship>>()
  for (const [part, bytes] of Object.entries(files)) {
    if (!part.endsWith(".rels")) continue
    const images = new Map<string, ImageRelationship>()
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
      const id = attribute(tag, "Id")
      if (id && type.endsWith("/image")) images.set(id, { target, external })
    })
    if (images.size && names.has(owner)) imageRelationships.set(owner, images)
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

  const owners = unzipSync(bytes, {
    filter: ({ name }) => name === main || imageRelationships.has(name),
  })
  const images = new Set<string>()
  for (const [owner, xml] of Object.entries(owners)) {
    const relations = imageRelationships.get(owner)
    readXml(xml, (tag) => {
      const isDrawingImage = tag.local === "blip" && drawingMl.has(tag.uri)
      const attributes = Object.values(tag.attributes).filter(({ uri }) =>
        officeRelationships.has(uri)
      )
      const embedId = attributes.find(({ local }) => local === "embed")?.value
      const embedded = embedId ? relations?.get(embedId) : undefined
      for (const { local, value } of attributes) {
        // Word can save both an embedded copy and a link for the same image.
        if (embedded?.target && !embedded.external && local === "link") continue
        const image = relations?.get(value)
        if (!image) {
          if (isDrawingImage && (local === "embed" || local === "link"))
            throw new Error("unsupported")
          continue
        }
        if (!image.target || image.external) throw new Error("unsupported")
        images.add(resolvePart(image.target, owner))
      }
    })
  }
  return images
}

const pngHeader = [137, 80, 78, 71, 13, 10, 26, 10]
const jpegHeader = [255, 216, 255]

function inspectPictures(bytes: Uint8Array, images: Set<string>) {
  if (!images.size) return
  const files = unzipSync(bytes, { filter: ({ name }) => images.has(name) })
  for (const name of images) {
    const picture = files[name]
    if (!picture?.length) throw new Error("unsupported")
    const signature = /\.png$/i.test(name)
      ? pngHeader
      : /\.jpe?g$/i.test(name)
        ? jpegHeader
        : undefined
    if (signature && !signature.every((byte, index) => picture[index] === byte))
      throw new Error("unsupported")
  }
}

export function inspectWriterPackage(
  input: ArrayBuffer,
  format: "odt" | "odp" | "docx"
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
    filter({ name }) {
      names.add(name)
      return format !== "docx"
        ? [manifest, "mimetype", "content.xml", "styles.xml"].includes(name)
        : name === "[Content_Types].xml" || name.endsWith(".rels")
    },
  })
  const images =
    format === "docx"
      ? inspectDocx(bytes, files, names)
      : inspectOdf(files, names, odfMime[format])
  inspectPictures(bytes, images)
}
