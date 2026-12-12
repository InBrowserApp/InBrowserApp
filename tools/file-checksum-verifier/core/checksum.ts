const ALGORITHMS_BY_LENGTH = new Map<number, Algorithm>([
  [32, "MD5"],
  [40, "SHA-1"],
  [64, "SHA-256"],
  [96, "SHA-384"],
  [128, "SHA-512"],
])

type Algorithm = "MD5" | "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512"
export type Checksum = Readonly<{ algorithm: Algorithm; hex: string }>
type Entry = Checksum & { filename?: string }
export type ParseError = "invalidChecksum" | "missingEntry" | "ambiguousEntry"

export function parseLine(line: string): Entry | undefined {
  const escaped = line.startsWith("\\")
  const text = escaped ? line.slice(1) : line
  const tagged =
    /^(MD5|SHA-?(?:1|256|384|512)) \((.+)\)\s*=\s*([a-f\d]+)\s*$/i.exec(text)
  const untagged = /^([a-f\d]+)(?:[\t ][ *](.+)|[\t ]+(\S.*))?[\t ]*$/i.exec(
    text
  )
  const hex = (tagged?.[3] ?? untagged?.[1])?.toLowerCase()
  if (!hex) return

  const algorithm = ALGORITHMS_BY_LENGTH.get(hex.length)
  if (!algorithm) return

  const tag = tagged && tagged[1]!.toUpperCase().replace("-", "")
  if (tag && tag !== algorithm.replace("-", "")) return

  let filename = tagged?.[2] ?? untagged?.[2] ?? untagged?.[3]
  if (filename && escaped) {
    filename = filename.replace(/\\([nr\\])/g, (_, char: string) =>
      char === "n" ? "\n" : char === "r" ? "\r" : "\\"
    )
  }
  return { algorithm, hex, filename }
}

export function parseChecksum(
  text: string,
  filename: string
): Checksum | ParseError {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trimStart())
    .filter((line) => line && !line.startsWith("#"))
  if (lines.length === 1) return parseLine(lines[0]!) ?? "invalidChecksum"

  const entries = lines.flatMap((line) => {
    const entry = parseLine(line)
    return entry ? [entry] : []
  })
  if (!entries.length) return "invalidChecksum"

  let match: Checksum | undefined
  for (const entry of entries) {
    if (entry.filename?.split("/").at(-1) !== filename) continue
    if (match && match.hex !== entry.hex) return "ambiguousEntry"
    match = entry
  }
  return match ?? "missingEntry"
}

export async function hashFile(
  file: Blob,
  algorithm: Algorithm,
  signal: AbortSignal,
  onProgress: (percent: number) => void
): Promise<string> {
  const { createMD5, createSHA1, createSHA256, createSHA384, createSHA512 } =
    await import("hash-wasm")
  const createHasher = {
    MD5: createMD5,
    "SHA-1": createSHA1,
    "SHA-256": createSHA256,
    "SHA-384": createSHA384,
    "SHA-512": createSHA512,
  }[algorithm]
  const hasher = await createHasher()

  const chunkSize = 2 * 1024 * 1024
  let progress = 0
  for (let offset = 0; offset < file.size; offset += chunkSize) {
    signal.throwIfAborted()
    const end = Math.min(file.size, offset + chunkSize)
    const chunk = await file.slice(offset, end).arrayBuffer()
    signal.throwIfAborted()
    hasher.update(new Uint8Array(chunk))
    const percent = Math.floor((end / file.size) * 100)
    if (percent > progress) {
      progress = percent
      onProgress(percent)
    }
  }
  signal.throwIfAborted()
  return hasher.digest()
}
