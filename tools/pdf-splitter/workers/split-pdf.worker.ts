import {
  isEncryptedPdfError,
  splitPdfDocument,
  type SplitPdfInput,
} from "../core/pdf-document"
import { createSingleResult, createZipResult } from "../client/result-builders"
import type { SplitResult } from "../components/results-card"

export type Request = Omit<SplitPdfInput, "sourceBytes"> & { file: File }
export type Reply =
  | SplitResult
  | "encrypted-pdf"
  | "split-failed"
  | "zip-failed"
  | "worker-not-supported"

async function split({ file, ...options }: Request): Promise<Reply> {
  try {
    const outputs = await splitPdfDocument({
      ...options,
      sourceBytes: await file.arrayBuffer(),
    })
    if (options.outputMode === "single") return createSingleResult(outputs)
    try {
      return createZipResult(outputs, options.outputBaseName)
    } catch {
      return "zip-failed"
    }
  } catch (error) {
    return isEncryptedPdfError(error) ? "encrypted-pdf" : "split-failed"
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  self.postMessage(await split(data))
}
