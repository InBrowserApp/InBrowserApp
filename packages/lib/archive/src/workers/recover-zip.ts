import { ArchiveError } from "../core/types"
import type { ArchiveRequest, ArchiveResponse } from "./protocol"
import type { ZipRecovery } from "./zip-recovery"

export async function recoverZip(file: File, signal: AbortSignal) {
  signal.throwIfAborted()
  const worker = new Worker(new URL("./archive.worker.ts", import.meta.url), {
    type: "module",
  })
  let abort: () => void
  try {
    return await new Promise<ZipRecovery>((resolve, reject) => {
      abort = () => reject(signal.reason)
      signal.addEventListener("abort", abort, { once: true })
      worker.onmessage = ({ data }: MessageEvent<ArchiveResponse>) => {
        if (data.type === "recovered-zip") resolve(data.recovery)
        else if (data.type === "error")
          reject(new ArchiveError(data.code, data.message))
      }
      worker.onerror = worker.onmessageerror = () =>
        reject(
          new ArchiveError(
            "archive-read-failed",
            "Could not start ZIP recovery."
          )
        )
      const request: ArchiveRequest = { id: 0, type: "recover-zip", file }
      worker.postMessage(request)
    })
  } finally {
    worker.terminate()
    signal.removeEventListener("abort", abort!)
  }
}

export type { ZipRecovery }
