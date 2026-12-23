export const separators = ["line", "blank", "none"] as const
export type Settings = {
  separator: (typeof separators)[number]
  headings: boolean
}
export type Request = Settings & { files: File[] }
export function fits(files: File[]) {
  return (
    files.length <= 100 &&
    files.reduce((sum, file) => sum + file.size, 0) <= 20 * 1024 ** 2
  )
}
async function read(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const encoding =
    bytes[0] === 255 && bytes[1] === 254
      ? "utf-16le"
      : bytes[0] === 254 && bytes[1] === 255
        ? "utf-16be"
        : "utf-8"
  try {
    const value = new TextDecoder(encoding, { fatal: true }).decode(bytes)
    return value.includes("\0") ? null : value
  } catch {
    return null
  }
}

function gap(previous: string, { separator, headings }: Settings) {
  if (separator === "none" && !headings) return ""
  const tail = previous.slice(-4).replace(/\r\n?/g, "\n")
  if (!tail.endsWith("\n")) return separator === "blank" ? "\n\n" : "\n"
  if (separator !== "blank" || tail.endsWith("\n\n")) return ""
  // The first LF after a bare CR only completes a CRLF pair.
  return previous.endsWith("\r") ? "\n\n" : "\n"
}
export async function merge(request: Request) {
  const invalid: number[] = []
  let readFailed = false
  const chunks: string[] = []
  for (const [index, file] of request.files.entries()) {
    const text = await read(file).catch(() => {
      readFailed = true
      return null
    })
    if (text === null) {
      invalid.push(index)
      continue
    }
    if (!text && !request.headings) continue
    if (chunks.length) chunks.push(gap(chunks.at(-1)!, request))
    const name = file.name.replace(/[\r\n\u2028\u2029\p{Bidi_Control}]/gu, " ")
    chunks.push(request.headings ? "--- " + name + " ---\n" + text : text)
  }
  if (invalid.length) return { invalid, readFailed }
  const merged = chunks.join("")
  const preview = merged.slice(0, 8000).replace(/[\ud800-\udbff]$/, "")
  return {
    invalid,
    preview,
    partial: preview.length < merged.length,
    output: new Blob([merged], { type: "text/plain;charset=utf-8" }),
  }
}
export type Reply = Awaited<ReturnType<typeof merge>> | "failed"
