import { parseFatturaPa } from "./core/invoice"

export async function openInvoice(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const prefix = new TextDecoder().decode(bytes.subarray(0, 256))
  const encoding =
    (bytes[0] === 0xff && bytes[1] === 0xfe) || bytes[1] === 0
      ? "utf-16le"
      : (bytes[0] === 0xfe && bytes[1] === 0xff) || bytes[0] === 0
        ? "utf-16be"
        : /^<\?xml\s[^?]*?\bencoding\s*=\s*["']([^"']+)/.exec(prefix)?.[1]
  const xml = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  return parseFatturaPa(xml)
}
