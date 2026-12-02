import { compressPresentation } from "./compress"
import type { Preset, Update } from "./types"

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; preset: Preset }>) => {
  try {
    const reply = await compressPresentation(
      data.file,
      data.preset,
      (done, total) =>
        self.postMessage({ kind: "progress", done, total } satisfies Update)
    )
    self.postMessage(reply)
  } catch {
    self.postMessage({ kind: "failed" } satisfies Update)
  }
}
