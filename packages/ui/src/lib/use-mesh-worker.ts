import { useEffect, useRef, useState } from "react"

type Request = { controller: AbortController; worker?: Worker }

export function useMeshWorker<Output, Settings = undefined>(
  getSample: () => Promise<File>,
  createWorker: () => Worker,
  buildMessage: (file: File, settings?: Settings) => unknown = (file) => file,
  prepare?: (file: File, signal: AbortSignal) => Promise<File>
) {
  type Result = { file: File; data: Output }
  const active = useRef<Request>(null)
  const [status, setStatus] = useState<"working" | "failed">()
  const [result, setResult] = useState<Result & { id: number }>()

  useEffect(
    () => () => {
      active.current?.controller.abort()
      active.current?.worker?.terminate()
      active.current = null
    },
    []
  )

  async function run(supplied?: File, settings?: Settings) {
    active.current?.controller.abort()
    active.current?.worker?.terminate()
    const request: Request = { controller: new AbortController() }
    active.current = request
    setStatus("working")

    function finish(output?: Result) {
      if (active.current !== request) return
      request.worker?.terminate()
      active.current = null
      if (output)
        setResult((previous) => ({ ...output, id: (previous?.id ?? 0) + 1 }))
      setStatus(output ? undefined : "failed")
    }

    try {
      const file = supplied ?? (await getSample())
      const { signal } = request.controller
      signal.throwIfAborted()
      const input = prepare ? await prepare(file, signal) : file
      signal.throwIfAborted()
      const worker = createWorker()
      request.worker = worker
      worker.onmessage = ({ data }: MessageEvent<Output | null>) =>
        finish(data === null ? undefined : { file, data })
      worker.onerror = () => finish()
      worker.postMessage(buildMessage(input, settings))
    } catch {
      finish()
    }
  }

  return { result, status, run }
}
