import { useEffect, useRef, useState } from "react"
import type { Request } from "./core/har"
import type { ReadResult } from "./workers/read.worker"

export type Capture = { name: string; requests: Request[] }

export function useCapture() {
  const [capture, setCapture] = useState<Capture>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<"readFailed" | "invalidHar">()
  const current = useRef<Worker | undefined>(undefined)

  function stop() {
    current.current?.terminate()
    current.current = undefined
  }
  useEffect(() => stop, [])

  function replace(next: Capture) {
    stop()
    setCapture(next)
    setLoading(false)
    setError(undefined)
  }

  function open(file: File) {
    stop()
    setLoading(true)
    setError(undefined)
    function finish(result: ReadResult) {
      if ("requests" in result)
        replace({ name: file.name, requests: result.requests })
      else {
        stop()
        setLoading(false)
        setError(result.error)
      }
    }
    try {
      const worker = new Worker(
        new URL("./workers/read.worker.ts", import.meta.url),
        { type: "module" }
      )
      current.current = worker
      worker.onmessage = ({ data }: MessageEvent<ReadResult>) => {
        if (current.current === worker) finish(data)
      }
      worker.onerror = () => {
        if (current.current === worker) finish({ error: "readFailed" })
      }
      worker.postMessage(file)
    } catch {
      finish({ error: "readFailed" })
    }
  }
  return { capture, loading, error, open, replace }
}
