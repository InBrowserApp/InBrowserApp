import { NcSession, UnsupportedFormat } from "./session"
import type { Request, Response } from "./types"

let session: NcSession | undefined
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") {
    try {
      session = await NcSession.open(data.file)
      self.postMessage({ type: "open", info: session.info } satisfies Response)
    } catch (error) {
      self.postMessage({
        type: "error",
        reason: error instanceof UnsupportedFormat ? "unsupported" : "invalid",
      } satisfies Response)
    }
  } else if (session) {
    const sample = await session.sample(data.index).catch(() => null)
    self.postMessage({
      type: "sample",
      index: data.index,
      sample,
    } satisfies Response)
  }
}
