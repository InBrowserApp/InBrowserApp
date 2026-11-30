import { useCallback, useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileCheck, TriangleAlert } from "@workspace/ui/icons"
import { Report } from "./report"
import type { Messages, WorkerReply } from "./types"

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<{
    file: File
    reply?: WorkerReply
  } | null>(null)
  const activeWorker = useRef<Worker | null>(null)
  const { file, reply } = selection ?? {}
  const checking = Boolean(file && !reply)
  const result = reply === "failed" ? null : reply
  const headline = result
    ? !result.report.valid
      ? messages.errorsFound
      : result.report.warningCount
        ? messages.warningsOnly
        : messages.noIssues
    : ""

  const stopWorker = useCallback(() => {
    activeWorker.current?.terminate()
    activeWorker.current = null
  }, [])
  useEffect(() => stopWorker, [stopWorker])

  function selectFile(file: File | null) {
    stopWorker()
    if (!file) {
      setSelection(null)
      return
    }

    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      activeWorker.current = worker

      const finish = (reply: WorkerReply) => {
        if (activeWorker.current !== worker) return
        stopWorker()
        setSelection({ file, reply })
      }
      worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => finish(data)
      worker.onerror = (event) => {
        event.preventDefault()
        finish("failed")
      }
      setSelection({ file })
      worker.postMessage(file)
    } catch {
      stopWorker()
      setSelection({ file, reply: "failed" })
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept=".epub,application/epub+zip"
        formats=".epub"
        icon={FileCheck}
        labels={messages}
        onFile={selectFile}
      />
      <p role="status" className="sr-only">
        {checking ? messages.checking : headline}
      </p>
      {checking && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
          <p aria-hidden="true" className="flex items-center gap-2 text-sm">
            <Spinner aria-hidden="true" />
            {messages.checking}
          </p>
          <Button
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={() => selectFile(null)}
          >
            {messages.cancel}
          </Button>
        </div>
      )}
      {reply === "failed" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertTitle>{messages.failed}</AlertTitle>
        </Alert>
      )}
      {file && result && (
        <Report
          fileName={file.name}
          validation={result}
          headline={headline}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
