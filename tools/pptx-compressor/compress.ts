import { DOMParser } from "@xmldom/xmldom"
import {
  BlobReader,
  BlobWriter,
  Uint8ArrayWriter,
  ZipReader,
  ZipWriter,
  type Entry,
} from "@zip.js/zip.js"
import { optimizeImage, type PictureMime } from "./optimize-image"
import type { Preset, Result } from "./types"

const namespace = "http://schemas.openxmlformats.org/package/2006/content-types"
const pptxMime =
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
const mainType = `${pptxMime}.main+xml`

function pictureType(path: string): PictureMime | undefined {
  if (path.startsWith("docProps/")) return undefined
  if (/\.jpe?g$/i.test(path)) return "image/jpeg"
  if (/\.png$/i.test(path)) return "image/png"
  return undefined
}

async function packageKind(
  entries: Entry[]
): Promise<"presentation" | "invalid" | "signed"> {
  const manifest = entries.find(
    ({ filename }) => filename === "[Content_Types].xml"
  )
  if (!manifest || manifest.directory) return "invalid"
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
  const declarations = Array.from(root.getElementsByTagNameNS(namespace, "*"))
  const main = declarations.find(
    (node) =>
      node.localName === "Override" &&
      node.getAttribute("ContentType") === mainType
  )
  const partName = main?.getAttribute("PartName")?.slice(1)
  if (
    !partName ||
    !entries.some(
      ({ filename, directory }) => !directory && filename === partName
    )
  )
    return "invalid"
  const signed =
    entries.some(({ filename }) => filename.startsWith("_xmlsignatures/")) ||
    declarations.some((node) =>
      node
        .getAttribute("ContentType")
        ?.startsWith(
          "application/vnd.openxmlformats-package.digital-signature-"
        )
    )
  return signed ? "signed" : "presentation"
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
      if (entries.some((entry) => entry.encrypted)) return { kind: "invalid" }
      const kind = await packageKind(entries)
      if (kind !== "presentation") return { kind }
    } catch {
      return { kind: "invalid" }
    }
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
      if (output && output.size < entry.compressedSize)
        replacements.set(entry.filename, output)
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
        // Some Office readers need the CRC and sizes in stored image headers.
        await writer.add(filename, new BlobReader(replacement), {
          entry,
          level: 0,
          bufferedWrite: true,
          dataDescriptor: false,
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
