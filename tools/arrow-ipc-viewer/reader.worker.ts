import { ArrowFormatError, ArrowSession } from "./session"
import type { Request, Response } from "./types"

let session: ArrowSession | undefined

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.type === "open") {
      session = ArrowSession.open(new Uint8Array(await data.file.arrayBuffer()))
      self.postMessage({
        type: "open",
        info: session.info,
        rows: session.page(0),
      } satisfies Response)
    } else if (session) {
      self.postMessage({
        type: "page",
        index: data.index,
        rows: session.page(data.index),
      } satisfies Response)
    }
  } catch (error) {
    self.postMessage({
      type: "error",
      reason: error instanceof ArrowFormatError ? error.reason : "invalid",
    } satisfies Response)
  }
}
