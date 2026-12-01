function decodeXml(bytes: Uint8Array) {
  const [first, second] = bytes
  if (first === 0xff && second === 0xfe)
    return new TextDecoder("utf-16le").decode(bytes)
  if (first === 0xfe && second === 0xff)
    return new TextDecoder("utf-16be").decode(bytes)
  const header = new TextDecoder().decode(bytes.subarray(0, 256))
  const encoding = header.match(
    /^<\?xml\s+[^>]*\bencoding\s*=\s*["']([^"']+)/i
  )?.[1]
  return new TextDecoder(encoding ?? "utf-8", { fatal: true }).decode(bytes)
}

export async function readScore(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) return decodeXml(bytes)

  const { unzipSync } = await import("fflate")
  const entry = (name: string) =>
    unzipSync(bytes, {
      filter: (file) => file.name === name,
    })[name]
  const container = entry("META-INF/container.xml")
  if (!container) throw new Error("Missing MXL container")
  const document = new DOMParser().parseFromString(
    decodeXml(container),
    "application/xml"
  )
  const path = document.querySelector("rootfile")?.getAttribute("full-path")
  const score = path && entry(path)
  if (!score) throw new Error("Missing MXL score")
  return decodeXml(score)
}
