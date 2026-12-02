import { inspectDocument } from "@workspace/legacy-doc"
import { failureCode } from "./editable-messages"
import type { Reply, Request } from "./editable-messages"
import { inspectLegacyPresentation } from "./inspect-ppt"
import { inspectWriterPackage } from "./inspect-writer-package"
import { createOdtEngineUrl } from "./odt-engine"
import { loadAssets } from "./load-assets"
import { checkImages, preflight as preflightRtf } from "./rtf/preflight"
import { bootstrap, guard } from "./scripts"

type EngineReply = Reply | { documentResourceBlocked: true }

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  let url: string | undefined
  let odtEngineUrl: string | undefined
  let engine: Worker | undefined
  let loading = false
  try {
    if (data.format === "ppt")
      inspectLegacyPresentation(data.input, { includeNotes: true })
    else if (data.format === "doc")
      inspectDocument(data.input, "document.doc", "binary")
    else if (data.format === "rtf")
      await checkImages(
        preflightRtf(data.input, { allowWmfFallback: true }).images
      )
    else inspectWriterPackage(data.input, data.format)
    self.postMessage({
      type: "progress",
      stage: "engineLoading",
    } satisfies Reply)
    loading = true
    const assets = await loadAssets()
    if (data.output === "odt") {
      odtEngineUrl = await createOdtEngineUrl(assets.engine)
      assets.engine = odtEngineUrl
    }
    url = URL.createObjectURL(
      new Blob([guard, "\n", bootstrap], { type: "text/javascript" })
    )
    const nativeWorker = new Worker(url)
    engine = nativeWorker
    loading = false

    const reply = await new Promise<Exclude<Reply, { type: "progress" }>>(
      (resolve) => {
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
        nativeWorker.postMessage({ ...data, assets, guard }, [
          data.input,
          assets.binary,
          assets.archive,
          ...assets.fonts,
        ])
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
    if (odtEngineUrl) URL.revokeObjectURL(odtEngineUrl)
  }
}
