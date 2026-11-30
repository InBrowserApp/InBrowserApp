import { readSource, simplifyMesh } from "./simplify"

self.addEventListener(
  "message",
  async ({ data }: MessageEvent<{ file: File; keep?: number }>) => {
    try {
      const input = await readSource(data.file)
      if (data.keep === undefined) {
        const { source } = input
        self.postMessage(source, {
          transfer: [source.positions.buffer, source.indices.buffer],
        })
      } else {
        const result = await simplifyMesh(input, data.keep)
        self.postMessage(result, {
          transfer: result.indices ? [result.indices.buffer] : [],
        })
      }
    } catch {
      self.postMessage(null)
    }
  }
)
