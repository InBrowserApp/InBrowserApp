import { fillBatch, type Update } from "./fill"

self.onmessage = async ({ data }: MessageEvent<readonly [File, File]>) => {
  const post = (update: Update) => self.postMessage(update)
  try {
    post(
      await fillBatch(data[0], data[1], (done, total) =>
        post({ kind: "progress", done, total })
      )
    )
  } catch {
    post({ kind: "failed" })
  }
}
