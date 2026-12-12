import { useCallback, useEffect, useRef } from "react"

export function useWorkerTask<Input, Output>(createWorker: () => Worker) {
  const active = useRef<Worker | null>(null)
  const cancel = useCallback(() => {
    active.current?.terminate()
    active.current = null
  }, [])

  useEffect(() => cancel, [cancel])

  function run(
    input: Input,
    onReply: (reply: Output) => void,
    onError: () => void
  ) {
    cancel()
    try {
      const worker = createWorker()
      active.current = worker
      worker.onmessage = ({ data }: MessageEvent<Output>) => {
        if (active.current !== worker) return
        cancel()
        onReply(data)
      }
      worker.onerror = worker.onmessageerror = () => {
        if (active.current !== worker) return
        cancel()
        onError()
      }
      worker.postMessage(input)
    } catch {
      cancel()
      onError()
    }
  }

  return { run, cancel }
}
