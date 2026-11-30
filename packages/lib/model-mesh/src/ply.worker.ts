import { parsePly } from "./ply-data"

self.addEventListener("message", async ({ data }: MessageEvent<File>) => {
  try {
    const result = parsePly(await data.arrayBuffer())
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
