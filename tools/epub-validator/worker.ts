import { EpubCheck, VERSION } from "@likecoin/epubcheck-ts"
import type { WorkerReply } from "./types"

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  let reply: WorkerReply
  try {
    const data = new Uint8Array(await file.arrayBuffer())
    const report = await EpubCheck.validate(data, undefined, file.name)
    reply = { report, engineVersion: VERSION }
  } catch {
    reply = "failed"
  }
  self.postMessage(reply)
}
