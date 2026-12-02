import { guessMimeType } from "@workspace/archive/mime"
import { extractExtension } from "@workspace/archive/path"
import { DOMParser } from "@xmldom/xmldom"
import {
  BlobReader,
  BlobWriter,
  Uint8ArrayWriter,
  ZipReader,
  type FileEntry,
} from "@zip.js/zip.js"

export type MediaKind = "image" | "audio" | "video"
export type MediaFile = { kind: MediaKind; file: File }

const contentTypesNamespace =
  "http://schemas.openxmlformats.org/package/2006/content-types"
const relationshipsNamespace =
  "http://schemas.openxmlformats.org/package/2006/relationships"
const documentRelationship =
  /^(?:http:\/\/schemas\.openxmlformats\.org\/officeDocument\/2006\/relationships|http:\/\/purl\.oclc\.org\/ooxml\/officeDocument\/relationships)\/(image|audio|video)$/
const mediaRelationship =
  "http://schemas.microsoft.com/office/2007/relationships/media"
const packageOrigin = "https://office-package.invalid"
const officeTypes = [
  { extension: "docx", folder: "word", main: "wordprocessingml.document" },
  { extension: "pptx", folder: "ppt", main: "presentationml.presentation" },
  { extension: "xlsx", folder: "xl", main: "spreadsheetml.sheet" },
]
const mainTypePrefix = "application/vnd.openxmlformats-officedocument."
const additionalMime = new Map([
  ["emf", "image/x-emf"],
  ["wmf", "image/x-wmf"],
  ["m4a", "audio/mp4"],
  ["mp3", "audio/mpeg"],
  ["wav", "audio/wav"],
  ["wma", "audio/x-ms-wma"],
  ["mid", "audio/midi"],
  ["mp4", "video/mp4"],
  ["m4v", "video/mp4"],
  ["mov", "video/quicktime"],
  ["avi", "video/x-msvideo"],
  ["wmv", "video/x-ms-wmv"],
  ["webm", "video/webm"],
  ["mpg", "video/mpeg"],
  ["mpeg", "video/mpeg"],
])

async function readXml(entry: FileEntry) {
  const content = await entry.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const encoding =
    content[0] === 0xff && content[1] === 0xfe
      ? "utf-16le"
      : content[0] === 0xfe && content[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(content)
  return new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(text, "application/xml")
}

function mediaKind(mime: string): MediaKind | undefined {
  if (mime.startsWith("image/")) return "image"
  if (mime.startsWith("audio/")) return "audio"
  if (mime.startsWith("video/")) return "video"
  return undefined
}

function partPath(
  target: string,
  source: string,
  entries: Map<string, FileEntry>
) {
  try {
    const url = new URL(target, `${packageOrigin}/${source}`)
    if (
      url.origin !== packageOrigin ||
      url.search ||
      url.hash ||
      target.includes("\\")
    )
      return undefined
    const path = url.pathname.slice(1)
    const decoded = decodeURI(path)
    return entries.has(path) ? path : entries.has(decoded) ? decoded : undefined
  } catch {
    return undefined
  }
}

async function findMedia(entries: Map<string, FileEntry>, folder: string) {
  const media = new Map<string, MediaKind | undefined>()
  for (const [path] of entries) {
    if (path.startsWith(`${folder}/media/`)) media.set(path, undefined)
  }
  for (const [path, entry] of entries) {
    const relationshipPart = path.match(/^(?:(.*)\/)?_rels\/(.*)\.rels$/)
    if (!relationshipPart) continue
    const source = [relationshipPart[1], relationshipPart[2]]
      .filter(Boolean)
      .join("/")
    if (source && !entries.has(source)) continue
    const xml = await readXml(entry)
    for (const node of Array.from(
      xml.getElementsByTagNameNS(relationshipsNamespace, "Relationship")
    )) {
      if (node.getAttribute("TargetMode") === "External") continue
      const type = node.getAttribute("Type") ?? ""
      const kind = documentRelationship.exec(type)?.[1] as MediaKind | undefined
      if (!kind && type !== mediaRelationship) continue
      const target = node.getAttribute("Target")
      const referenced = target && partPath(target, source, entries)
      if (referenced) media.set(referenced, kind ?? media.get(referenced))
    }
  }
  return media
}

function downloadName(path: string, names: Set<string>) {
  const name = path
    .slice(path.lastIndexOf("/") + 1)
    .replace(/[\\:\p{Cc}]/gu, "_")
  const dot = name.lastIndexOf(".")
  const base = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot) : ""
  let result = name
  for (let suffix = 2; names.has(result.toLowerCase()); suffix++)
    result = `${base} (${suffix})${ext}`
  names.add(result.toLowerCase())
  return result
}

export async function extractOfficeMedia(file: File): Promise<MediaFile[]> {
  const format = officeTypes.find(
    ({ extension }) => extension === extractExtension(file.name)
  )
  if (!format) throw new Error("Unsupported Office format")

  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const entries = new Map(
      (await reader.getEntries()).flatMap((entry) =>
        entry.directory ? [] : [[entry.filename, entry] as const]
      )
    )
    const manifest = entries.get("[Content_Types].xml")
    if (!manifest) throw new Error("Office package manifest missing")
    const xml = await readXml(manifest)
    const typeMap = (tag: string, attribute: string) =>
      new Map(
        Array.from(
          xml.getElementsByTagNameNS(contentTypesNamespace, tag),
          (node) => [
            node.getAttribute(attribute) ?? "",
            node.getAttribute("ContentType") ?? "",
          ]
        )
      )
    const defaults = typeMap("Default", "Extension")
    const overrides = typeMap("Override", "PartName")
    const expected = `${mainTypePrefix}${format.main}.main+xml`
    if (
      ![...overrides].some(
        ([path, type]) => type === expected && entries.has(path.slice(1))
      )
    )
      throw new Error("Office document part missing")

    const media: MediaFile[] = []
    const names = new Set<string>()
    for (const [path, relatedKind] of await findMedia(entries, format.folder)) {
      const extension = extractExtension(path)
      const declared = (
        overrides.get(`/${path}`) ??
        defaults.get(extension) ??
        ""
      ).toLowerCase()
      const mime = mediaKind(declared)
        ? declared
        : (additionalMime.get(extension) ?? guessMimeType(path))
      const kind = mediaKind(mime) ?? relatedKind
      if (!kind) continue
      const blob = await entries
        .get(path)!
        .getData(new BlobWriter(mime), { checkSignature: true })
      media.push({
        kind,
        file: new File([blob], downloadName(path, names), { type: mime }),
      })
    }
    const order = new Intl.Collator("en", { numeric: true })
    return media.sort((a, b) => order.compare(a.file.name, b.file.name))
  } finally {
    await reader.close()
  }
}
