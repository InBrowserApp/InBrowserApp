import { inspectFont } from "./font"
import type { FontDetails } from "./font"

export type FontResponse = FontDetails | { error: true }

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; lang: string }>) => {
  try {
    const font = await inspectFont(
      new Uint8Array(await data.file.arrayBuffer()),
      data.lang
    )
    self.postMessage(font satisfies FontResponse, [font.points.buffer])
  } catch {
    self.postMessage({ error: true } satisfies FontResponse)
  }
}
