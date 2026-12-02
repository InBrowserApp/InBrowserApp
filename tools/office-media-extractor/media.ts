import { guessMimeType } from "@workspace/archive/mime"
import { extractExtension } from "@workspace/archive/path"
import { DOMParser } from "@xmldom/xmldom"
import { BlobReader, BlobWriter, TextWriter, ZipReader } from "@zip.js/zip.js"

export type MediaKind = "image" | "audio" | "video"
export type MediaFile = { kind: MediaKind; file: File }

const namespace = "http://schemas.openxmlformats.org/package/2006/content-types"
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

function parseTypes(text: string) {
  const root = new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(text, "application/xml")
  const types = (tag: string, key: string) =>
    new Map(
      Array.from(root.getElementsByTagNameNS(namespace, tag), (node) => [
        node.getAttribute(key) ?? "",
        node.getAttribute("ContentType") ?? "",
      ])
    )
  return {
    defaults: types("Default", "Extension"),
    overrides: types("Override", "PartName"),
  }
}

function mediaKind(mime: string): MediaKind | undefined {
  if (mime.startsWith("image/")) return "image"
  if (mime.startsWith("audio/")) return "audio"
  if (mime.startsWith("video/")) return "video"
  return undefined
}

export async function extractOfficeMedia(file: File): Promise<MediaFile[]> {
  const format = officeTypes.find(
    ({ extension }) => extension === extractExtension(file.name)
  )
  if (!format) throw new Error("Unsupported Office format")

  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const entries = await reader.getEntries()
    const manifest = entries.find(
      (entry) => !entry.directory && entry.filename === "[Content_Types].xml"
    )
    if (!manifest || manifest.directory)
      throw new Error("Office package manifest missing")
    const xml = await manifest.getData(new TextWriter(), {
      checkSignature: true,
    })
    const { defaults, overrides } = parseTypes(xml)
    const expected = `${mainTypePrefix}${format.main}.main+xml`
    if (
      !entries.some(
        ({ filename, directory }) =>
          !directory && overrides.get(`/${filename}`) === expected
      )
    )
      throw new Error("Office document part missing")

    const prefix = `${format.folder}/media/`
    const media: MediaFile[] = []
    const names = new Set<string>()
    for (const entry of entries) {
      if (entry.directory || !entry.filename.startsWith(prefix)) continue
      const name = entry.filename.slice(prefix.length)
      if (
        !name ||
        name === "." ||
        name === ".." ||
        name.includes("/") ||
        name.includes("\\") ||
        names.has(name.toLowerCase())
      )
        continue
      const extension = extractExtension(name)
      const declared = (
        overrides.get(`/${entry.filename}`) ??
        defaults.get(extension) ??
        ""
      ).toLowerCase()
      const mime = mediaKind(declared)
        ? declared
        : (additionalMime.get(extension) ?? guessMimeType(name))
      const kind = mediaKind(mime)
      if (!kind) continue
      const blob = await entry.getData(new BlobWriter(mime), {
        checkSignature: true,
      })
      media.push({ kind, file: new File([blob], name, { type: mime }) })
      names.add(name.toLowerCase())
    }
    const order = new Intl.Collator("en", { numeric: true })
    return media.sort((a, b) => order.compare(a.file.name, b.file.name))
  } finally {
    await reader.close()
  }
}
