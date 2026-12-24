export async function decode(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const encoding =
    bytes[0] === 255 && bytes[1] === 254
      ? "utf-16le"
      : bytes[0] === 254 && bytes[1] === 255
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  if (text.includes("\0")) throw new Error("Binary file")
  return text.replace(/\r\n?/g, "\n")
}
