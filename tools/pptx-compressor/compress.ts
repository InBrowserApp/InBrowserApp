import { DOMParser } from "@xmldom/xmldom"
import {
  BlobReader,
  BlobWriter,
  Uint8ArrayWriter,
  ZipReader,
  ZipWriter,
  type Entry,
} from "@zip.js/zip.js"
import { optimizeImage } from "./optimize-image"
import type { Preset, Result } from "./types"

const namespace = "http://schemas.openxmlformats.org/package/2006/content-types"
const pptxMime =
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
const mainType = `${pptxMime}.main+xml`

function pictureType(path: string) {
  if (path.startsWith("docProps/")) return undefined
  if (/\.jpe?g$/i.test(path)) return "image/jpeg"
  if (/\.png$/i.test(path)) return "image/png"
  return undefined
}

async function isPresentation(entries: Entry[]) {
  const manifest = entries.find(
    ({ filename }) => filename === "[Content_Types].xml"
  )
  if (!manifest || manifest.directory) return false
  const bytes = await manifest.getData(new Uint8ArrayWriter(), {
    checkSignature: true,
  })
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const contents = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  const root = new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(contents, "application/xml")
  const main = Array.from(
    root.getElementsByTagNameNS(namespace, "Override")
  ).find((node) => node.getAttribute("ContentType") === mainType)
  const partName = main?.getAttribute("PartName")?.slice(1)
  return Boolean(
    partName &&
    entries.some(
      ({ filename, directory }) => !directory && filename === partName
    )
  )
}

export async function compressPresentation(
  source: File,
  preset: Preset,
  progress: (done: number, total: number) => void
): Promise<Result> {
  if (!/\.pptx$/i.test(source.name)) return { kind: "invalid" }
  const reader = new ZipReader(new BlobReader(source), { useWebWorkers: false })
  try {
    let entries: Entry[]
    try {
      entries = await reader.getEntries()
      if (
        entries.some((entry) => entry.encrypted) ||
        !(await isPresentation(entries))
      )
        return { kind: "invalid" }
    } catch {
      return { kind: "invalid" }
    }
    if (entries.some(({ filename }) => filename.startsWith("_xmlsignatures/")))
      return { kind: "failed" }

    const pictures = entries.flatMap((entry) => {
      const type = pictureType(entry.filename)
      return !entry.directory && type ? [{ entry, type }] : []
    })
    if (!pictures.length) return { kind: "noPictures" }
    const replacements = new Map<string, Blob>()
    for (const [index, { entry, type }] of pictures.entries()) {
      const original = await entry.getData(new BlobWriter(type), {
        checkSignature: true,
      })
      const output = await optimizeImage(original, type, preset)
      if (output) replacements.set(entry.filename, output)
      progress(index + 1, pictures.length)
    }
    if (!replacements.size) return { kind: "noSavings" }

    const writer = new ZipWriter(new BlobWriter(pptxMime), {
      useWebWorkers: false,
    })
    for (const entry of entries) {
      const { filename } = entry
      const replacement = replacements.get(filename)
      if (replacement) {
        await writer.add(filename, new BlobReader(replacement), {
          entry,
          level: 0,
        })
      } else if (entry.directory) {
        await writer.add(filename, undefined, { entry, directory: true })
      } else {
        const stored = await entry.getData(new BlobWriter(), {
          passThrough: true,
        })
        await writer.add(filename, new BlobReader(stored), {
          entry,
          passThrough: true,
        })
      }
    }
    const output = await writer.close()
    return output.size < source.size
      ? { kind: "ready", output }
      : { kind: "noSavings" }
  } catch {
    return { kind: "failed" }
  } finally {
    await reader.close()
  }
}
