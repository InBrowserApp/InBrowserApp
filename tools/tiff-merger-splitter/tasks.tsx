import { useEffect, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type EnglishMessages from "./messages/en.json"
import type { Request, Result } from "./worker"

export function runTiffTask(request: Request) {
  const worker = new Worker(new URL("./worker.ts", import.meta.url), {
    type: "module",
  })
  let finish!: (value: Result | null | undefined) => void
  const result = new Promise<Result | null | undefined>((resolve) => {
    finish = (value) => {
      worker.terminate()
      resolve(value)
    }
    worker.onmessage = ({ data }: MessageEvent<Result | null>) => finish(data)
    worker.onerror = () => finish(null)
    worker.postMessage(request)
  })
  return { result, cancel: () => finish(undefined) }
}

export function useTiffDownload() {
  const task = useRef<ReturnType<typeof runTiffTask> | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => () => task.current?.cancel(), [])

  function clear() {
    task.current?.cancel()
    task.current = null
    setBusy(false)
    setFailed(false)
  }

  async function download(request: Request, filename: string) {
    clear()
    try {
      const job = runTiffTask(request)
      task.current = job
      setBusy(true)
      const value = await job.result
      if (task.current !== job) return

      if (value instanceof Blob) downloadBlob(value, filename)
      else setFailed(true)
    } catch {
      setFailed(true)
    }
    task.current = null
    setBusy(false)
  }

  return { busy, failed, clear, download }
}

export async function pageCounts(files: File[]) {
  try {
    const result = await runTiffTask({ kind: "inspect", files }).result
    if (Array.isArray(result)) return result
  } catch {
    // Allow a new selection if the worker failed to start.
  }
  return files.map(() => 0)
}

export function JobStatus({
  messages,
  job,
}: {
  messages: typeof EnglishMessages
  job: ReturnType<typeof useTiffDownload>
}) {
  return (
    <>
      {job.busy && (
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <p role="status">{messages.working}</p>
          <Button type="button" variant="outline" onClick={job.clear}>
            {messages.cancel}
          </Button>
        </div>
      )}
      {job.failed && (
        <p role="alert" className="text-sm text-destructive">
          {messages.exportError}
        </p>
      )}
    </>
  )
}
