import { parsePly } from "./ply-data"

self.addEventListener("message", ({ data }: MessageEvent<ArrayBuffer>) => {
  try {
    const result = parsePly(data)
    const transfer = [
      result.positions,
      result.normals,
      result.colors,
      result.indices,
    ].flatMap((array) => (array ? [array.buffer] : []))
    self.postMessage(result, { transfer })
  } catch {
    self.postMessage(null)
  }
})
