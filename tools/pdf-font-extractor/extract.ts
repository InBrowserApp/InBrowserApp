import {
  readFontResources,
  type FontError,
} from "@workspace/pdf-reader/font-resources"
import { PDFArray, PDFName, type PDFStream } from "pdf-lib"

export type Result = FontError | { files: File[]; skipped: number }

async function extension(blob: Blob) {
  const bytes = new Uint8Array(await blob.slice(0, 12).arrayBuffer())
  if (bytes.length < 12) return
  const tag = String.fromCharCode(...bytes.slice(0, 4))
  if (tag === "\x00\x01\x00\x00" || tag === "true") return "ttf"
  if (tag === "OTTO") return "otf"
  if (tag.startsWith("%!")) return "type1"
  if (
    bytes[0] === 1 &&
    bytes[1] === 0 &&
    bytes[2]! >= 4 &&
    bytes[2]! < blob.size &&
    bytes[3]! >= 1 &&
    bytes[3]! <= 4
  )
    return "cff"
  return undefined
}

function source(program: PDFStream) {
  const dict = program.dict
  let filter = dict.lookup(PDFName.of("Filter"))
  if (filter instanceof PDFArray && filter.size() === 1)
    filter = filter.lookup(0)
  if (
    filter &&
    (filter !== PDFName.of("FlateDecode") ||
      dict.lookup(PDFName.of("DecodeParms")))
  )
    return
  const stream = new Blob([program.getContents().slice()]).stream()
  return filter
    ? stream.pipeThrough(new DecompressionStream("deflate"))
    : stream
}

export async function extract(file: File): Promise<Result> {
  const fonts = await readFontResources(file)
  if (typeof fonts === "string") return fonts
  const files: File[] = []
  const programs = new Map<PDFStream, string>()
  for (const { name, program, subset } of fonts) {
    if (program && (subset || !programs.has(program)))
      programs.set(program, name)
  }
  if (programs.size > 200) return "limit"
  let remaining = 64 * 1024 * 1024
  for (const [program, name] of programs) {
    try {
      const reader = source(program)?.getReader()
      if (!reader) continue
      const chunks: BlobPart[] = []
      // Charge even partially decoded streams against the document budget.
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        remaining -= value.length
        if (remaining < 0) {
          void reader.cancel().catch(() => {})
          return "limit"
        }
        chunks.push(value)
      }
      const blob = new Blob(chunks)
      const ext = await extension(blob)
      if (!ext) continue
      const safe = Array.from(name.replace(/[^\p{L}\p{N}_+-]+/gu, "_"))
        .slice(0, 55)
        .join("")
      files.push(
        new File([blob], `${files.length + 1}-${safe}.${ext}`, {
          type: "application/octet-stream",
        })
      )
    } catch {
      // A broken stream should not prevent downloads of other fonts.
    }
  }
  return { files, skipped: programs.size - files.length }
}
