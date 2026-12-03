import { parseStatement } from "./core/statement"

function decode(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe)
    return new TextDecoder("utf-16le").decode(bytes)
  if (bytes[0] === 0xfe && bytes[1] === 0xff)
    return new TextDecoder("utf-16be").decode(bytes)

  const header = new TextDecoder().decode(bytes.subarray(0, 512))
  const xmlEncoding = /<\?xml\b[^>]*\bencoding\s*=\s*["']([^"']+)["']/i.exec(
    header
  )?.[1]
  const charset = /^CHARSET:(\d+)\s*$/im.exec(header)?.[1]
  const encoding =
    xmlEncoding ??
    (charset === "65001"
      ? "utf-8"
      : charset?.startsWith("125")
        ? `windows-${charset}`
        : undefined)
  if (encoding) return new TextDecoder(encoding).decode(bytes)
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder("windows-1252").decode(bytes)
  }
}

export async function readStatement(file: File) {
  return parseStatement(decode(new Uint8Array(await file.arrayBuffer())))
}
