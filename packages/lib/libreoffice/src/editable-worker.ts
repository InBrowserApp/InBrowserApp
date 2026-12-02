import { inspectDocument } from "@workspace/legacy-doc"
import { failureCode } from "./editable-messages"
import type { Reply, Request } from "./editable-messages"
import { loadAssets } from "./load-assets"
import { bootstrap, guard } from "./scripts"

type EngineReply = Reply | { documentResourceBlocked: true }

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  let url: string | undefined
  let engine: Worker | undefined
  let loading = false
  try {
    inspectDocument(data.input, "document.doc")
    self.postMessage({
      type: "progress",
      stage: "engineLoading",
    } satisfies Reply)
    loading = true
    const assets = await loadAssets()
    url = URL.createObjectURL(
      new Blob([guard, "\n", bootstrap], { type: "text/javascript" })
    )
    const nativeWorker = new Worker(url)
    engine = nativeWorker
    loading = false

    const reply = await new Promise<Exclude<Reply, { type: "progress" }>>(
      (resolve, reject) => {
        nativeWorker.onmessage = ({
          data: message,
        }: MessageEvent<EngineReply>) => {
          if ("documentResourceBlocked" in message)
            resolve({ type: "error", code: "unsupported" })
          else if (message.type === "progress") self.postMessage(message)
          else resolve(message)
        }
        nativeWorker.onerror = nativeWorker.onmessageerror = () =>
          resolve({ type: "error", code: "engineUnavailable" })
        try {
          nativeWorker.postMessage({ ...data, assets, guard }, [
            data.input,
            assets.binary,
            assets.archive,
            ...assets.fonts,
          ])
        } catch (error) {
          reject(error)
        }
      }
    )
    if (reply.type === "result")
      self.postMessage(reply, { transfer: [reply.bytes] })
    else self.postMessage(reply)
  } catch (error) {
    const code = failureCode(error)
    self.postMessage({
      type: "error",
      code: loading && code !== "resource" ? "engineUnavailable" : code,
    } satisfies Reply)
  } finally {
    engine?.terminate()
    if (url) URL.revokeObjectURL(url)
  }
}
