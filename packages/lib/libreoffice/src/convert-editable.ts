import { failureCode } from "./editable-messages"
import type {
  ConversionFormat,
  EditableFormat,
  Failure,
  Progress,
  Reply,
  Request,
} from "./editable-messages"

export type { EditableFormat, Failure, Progress }

export class EditableConversionError extends Error {
  constructor(readonly code: Failure) {
    super(code)
  }
}

export function convertEditable(
  file: File,
  format: EditableFormat,
  signal: AbortSignal,
  progress: (stage: Progress) => void
) {
  return convert(file, format, signal, progress)
}

export function renderOdp(
  file: File,
  signal: AbortSignal,
  progress: (stage: Progress) => void
) {
  return convert(file, { format: "odp", output: "pdf" }, signal, progress)
}

async function convert(
  file: File,
  format: ConversionFormat,
  signal: AbortSignal,
  progress: (stage: Progress) => void
): Promise<ArrayBuffer> {
  signal.throwIfAborted()
  if (
    !globalThis.crossOriginIsolated ||
    typeof SharedArrayBuffer === "undefined"
  )
    throw new EditableConversionError("engineUnavailable")

  const input = await file.arrayBuffer().catch((error: unknown) => {
    throw new EditableConversionError(failureCode(error))
  })
  signal.throwIfAborted()
  let worker: Worker
  try {
    worker = new Worker(new URL("./editable-worker.ts", import.meta.url), {
      type: "module",
    })
  } catch {
    throw new EditableConversionError("engineUnavailable")
  }

  return new Promise((resolve, reject) => {
    const close = () => {
      signal.removeEventListener("abort", abort)
      worker.terminate()
    }
    const abort = () => {
      close()
      reject(signal.reason)
    }
    const fail = (code: Failure) => {
      close()
      reject(new EditableConversionError(code))
    }
    worker.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (data.type === "result") {
        close()
        resolve(data.bytes)
      } else if (data.type === "error") fail(data.code)
      else progress(data.stage)
    }
    worker.onerror = worker.onmessageerror = () => fail("engineUnavailable")
    signal.addEventListener("abort", abort, { once: true })
    try {
      worker.postMessage({ input, ...format } satisfies Request, [input])
    } catch (error) {
      fail(failureCode(error))
    }
  })
}
