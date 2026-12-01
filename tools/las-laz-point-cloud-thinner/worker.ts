import { LasFileError } from "./header"
import { thinPointCloud, type Sampling } from "./thin"

export type ThinRequest = { file: File; sampling: Sampling }

export type ThinEvent =
  | { type: "progress"; percent: number }
  | { type: "done"; file: Blob; kept: number }
  | { type: "error"; message: "failed" | "compatibility" }

function send(event: ThinEvent) {
  self.postMessage(event)
}

self.onmessage = async ({ data }: MessageEvent<ThinRequest>) => {
  try {
    const result = await thinPointCloud(data.file, data.sampling, (percent) =>
      send({ type: "progress", percent })
    )
    send({ type: "done", ...result })
  } catch (cause) {
    const message =
      cause instanceof LasFileError && cause.kind === "compatibility"
        ? "compatibility"
        : "failed"
    send({ type: "error", message })
  }
}
