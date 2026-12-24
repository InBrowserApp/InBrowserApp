import { compressOffice } from "./compress"
import type { Format, Preset, Update } from "./types"

self.onmessage = async ({
  data,
}: MessageEvent<{ format: Format; file: File; preset: Preset }>) => {
  try {
    const reply = await compressOffice(
      data.format,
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
