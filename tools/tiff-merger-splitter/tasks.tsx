import { useEffect, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type EnglishMessages from "./messages/en.json"
import type { Request, Result } from "./worker"

function runTiffTask(request: Request) {
  const worker = new Worker(new URL("./worker.ts", import.meta.url), {
    type: "module",
  })
  let finish!: (value: Result | null) => void
  const result = new Promise<Result | null>((resolve) => {
    finish = (value) => {
      worker.terminate()
      resolve(value)
    }
    worker.onmessage = ({ data }: MessageEvent<Result | null>) => finish(data)
    worker.onerror = worker.onmessageerror = () => finish(null)
    try {
      worker.postMessage(request)
    } catch {
      finish(null)
    }
  })
  return { result, cancel: () => finish(null) }
}

export function useTiffDownload() {
  const task = useRef<ReturnType<typeof runTiffTask> | null>(null)
  const [status, setStatus] = useState<"idle" | "working" | "failed">("idle")

  useEffect(
    () => () => {
      task.current?.cancel()
      task.current = null
    },
    []
  )

  function clear() {
    task.current?.cancel()
    task.current = null
    setStatus("idle")
  }

  async function download(request: Request, filename: string) {
    clear()
    try {
      const job = runTiffTask(request)
      task.current = job
      setStatus("working")
      const value = await job.result
      if (task.current !== job) return

      if (value instanceof Blob) {
        downloadBlob(value, filename)
        setStatus("idle")
      } else {
        setStatus("failed")
      }
    } catch {
      setStatus("failed")
    }
    task.current = null
  }

  return {
    busy: status === "working",
    failed: status === "failed",
    clear,
    download,
  }
}

export async function pageCounts(files: File[], signal?: AbortSignal) {
  try {
    const task = runTiffTask({ kind: "inspect", files })
    signal?.addEventListener("abort", task.cancel, { once: true })
    try {
      const result = await task.result
      if (Array.isArray(result)) return result
    } finally {
      signal?.removeEventListener("abort", task.cancel)
    }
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
