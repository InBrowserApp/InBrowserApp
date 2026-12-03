import { inspectSticker, type Inspection } from "./core/inspection"

export type Reply = Inspection | null

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(
      (await inspectSticker(await data.arrayBuffer())) satisfies Reply
    )
  } catch {
    self.postMessage(null satisfies Reply)
  }
}
