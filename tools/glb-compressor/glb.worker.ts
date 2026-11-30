import { compressGlb } from "./compress"
import type { Settings } from "./types"

self.addEventListener(
  "message",
  async ({ data }: MessageEvent<{ file: File; settings: Settings }>) => {
    try {
      self.postMessage(await compressGlb(data.file, data.settings))
    } catch {
      self.postMessage(null)
    }
  }
)
