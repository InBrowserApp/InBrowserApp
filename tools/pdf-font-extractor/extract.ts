import {
  readFontResources,
  type FontError,
} from "@workspace/pdf-reader/font-resources"
import {
  PDFArray,
  PDFDict,
  PDFNull,
  PDFNumber,
  PDFName,
  type PDFStream,
} from "pdf-lib"

type Entry = { file: File; subset: boolean }
export type Result = FontError | { files: Entry[]; skipped: number }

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
  const field = (name: string) => {
    const value = program.dict.lookup(PDFName.of(name))
    return value instanceof PDFArray && value.size() === 1
      ? value.lookup(0)
      : value
  }
  const filter = field("Filter")
  if (filter) {
    if (filter !== PDFName.of("FlateDecode")) return
    const params = field("DecodeParms")
    if (params && params !== PDFNull) {
      if (!(params instanceof PDFDict)) return
      const predictor = params.lookupMaybe(PDFName.of("Predictor"), PDFNumber)
      if (predictor && predictor.asNumber() !== 1) return
    }
  }
  const blob = new Blob([program.getContents().slice()])
  return filter
    ? blob.stream().pipeThrough(new DecompressionStream("deflate"))
    : blob
}

export async function extract(file: File): Promise<Result> {
  const fonts = await readFontResources(file)
  if (typeof fonts === "string") return fonts
  const files: Entry[] = []
  const programs = new Map<PDFStream, { name: string; subset: boolean }>()
  for (const { name, program, subset } of fonts) {
    if (program && (subset || !programs.has(program)))
      programs.set(program, { name, subset })
  }
  if (programs.size > 200) return "limit"
  let remaining = 64 * 1024 * 1024
  for (const [program, { name, subset }] of programs) {
    try {
      const input = source(program)
      if (!input) continue
      let blob: Blob
      if (input instanceof Blob) {
        remaining -= input.size
        if (remaining < 0) return "limit"
        blob = input
      } else {
        const reader = input.getReader()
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
        blob = new Blob(chunks)
      }
      const ext = await extension(blob)
      if (!ext) continue
      const safe = Array.from(name.replace(/[^\p{L}\p{N}_+-]+/gu, "_"))
        .slice(0, 55)
        .join("")
      files.push({
        subset,
        file: new File([blob], `${files.length + 1}-${safe}.${ext}`, {
          type: "application/octet-stream",
        }),
      })
    } catch {
      // A broken stream should not prevent downloads of other fonts.
    }
  }
  return { files, skipped: programs.size - files.length }
}
