import { openArchive } from "@workspace/archive/archive"
import { createZip } from "@workspace/archive/write-zip"
import { SaxesParser } from "saxes"

export const kmlMime = "application/vnd.google-earth.kml+xml"
const kmzMime = "application/vnd.google-earth.kmz"
export class MissingKmlError extends Error {}

export async function validateKml(blob: Blob, signal?: AbortSignal) {
  const prefix = new Uint8Array(await blob.slice(0, 256).arrayBuffer())
  const [first, second] = prefix
  const declaration = new TextDecoder().decode(prefix)
  const declared = /^<\?xml\b[^?]*\bencoding\s*=\s*["']([^"']+)/i.exec(
    declaration
  )?.[1]
  const encoding =
    (first === 0xff && second === 0xfe) || (first === 0x3c && second === 0)
      ? "utf-16le"
      : (first === 0xfe && second === 0xff) || (first === 0 && second === 0x3c)
        ? "utf-16be"
        : (declared ?? "utf-8")
  const reader = blob
    .stream()
    .pipeThrough(new TextDecoderStream(encoding, { fatal: true }))
    .getReader()
  let root: string | undefined
  const parser = new SaxesParser({ xmlns: true })
  parser.on("opentag", (tag) => {
    root ??= tag.local
  })
  try {
    for (;;) {
      signal?.throwIfAborted()
      const part = await reader.read()
      if (part.done) break
      parser.write(part.value)
    }
    parser.close()
    if (root !== "kml") throw new Error("Missing KML root")
  } finally {
    await reader.cancel().catch(() => {})
  }
}

export async function openKmz(file: File, signal?: AbortSignal) {
  const archive = await openArchive(file, signal)
  const files = archive.entries.filter((entry) => entry.kind === "file")
  const documents = [
    ...new Set(
      files
        .filter((entry) => entry.extension === "kml")
        .map((entry) => entry.path)
    ),
  ]
  if (archive.format !== "zip" || !documents.length || signal?.aborted) {
    await archive.dispose()
    signal?.throwIfAborted()
    if (archive.format !== "zip") throw new Error("Invalid KMZ container")
    throw new MissingKmlError("Missing KML document")
  }
  const main =
    documents.find((path) => path.toLowerCase() === "doc.kml") ?? documents[0]!
  return { archive, documents, main, supporting: files.length - 1 }
}

export function supportItems(kml: File, files: readonly File[]) {
  const items = new Map<string, File>()
  for (const file of files) {
    const relative = file.webkitRelativePath
    const path = relative
      ? relative.slice(relative.indexOf("/") + 1)
      : file.name
    const segments = path.split("/")
    if (
      segments.some(
        (segment) => !segment || segment === "." || segment === ".."
      ) ||
      path.includes("\\") ||
      (segments.length === 1 &&
        ["doc.kml", kml.name.toLowerCase()].includes(path.toLowerCase()))
    )
      continue
    items.set(path, file)
  }
  return Array.from(items, ([path, file]) => ({ path, file }))
}

export async function makeKmz(
  kml: File,
  supporting: ReturnType<typeof supportItems>,
  signal: AbortSignal
) {
  const archive = await createZip(
    [{ path: "doc.kml", file: kml }, ...supporting],
    6,
    signal,
    () => {}
  )
  return archive.slice(0, archive.size, kmzMime)
}
