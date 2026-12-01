import { Zip, ZipPassThrough } from "fflate"

export function frameFilename(index: number, count: number) {
  const digits = Math.max(3, String(count).length)
  return `frame-${String(index + 1).padStart(digits, "0")}.png`
}

export function createFrameArchive(count: number) {
  const chunks: Uint8Array<ArrayBuffer>[] = []
  const timing = ["filename,duration_ms"]
  const zip = new Zip((error, chunk) => {
    if (error) throw error
    chunks.push(new Uint8Array(chunk))
  })

  function append(name: string, bytes: Uint8Array) {
    const entry = new ZipPassThrough(name)
    zip.add(entry)
    entry.push(bytes, true)
  }

  return {
    async addFrame(index: number, delay: number, png: Blob) {
      const name = frameFilename(index, count)
      append(name, new Uint8Array(await png.arrayBuffer()))
      timing.push(`${name},${delay}`)
    },
    finish() {
      append("timing.csv", new TextEncoder().encode(timing.join("\n") + "\n"))
      zip.end()
      return new Blob(chunks, { type: "application/zip" })
    },
  }
}
