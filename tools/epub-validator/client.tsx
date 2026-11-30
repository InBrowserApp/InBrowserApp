import { useEffect, useState } from "react"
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
  const [file, setFile] = useState<File | null>(null)
  const [completed, setCompleted] = useState<{
    file: File
    reply: WorkerReply
  } | null>(null)

  useEffect(() => {
    if (!file) return
    let worker: Worker | undefined
    let active = true

    function stop() {
      active = false
      worker?.terminate()
      worker = undefined
    }

    const finish = (reply: WorkerReply) => {
      if (!active) return
      stop()
      setCompleted({ file, reply })
    }

    try {
      worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => finish(data)
      worker.onerror = (event) => {
        event.preventDefault()
        finish("failed")
      }
      worker.postMessage(file)
    } catch {
      finish("failed")
    }
    return stop
  }, [file])

  function selectFile(nextFile: File | null) {
    setCompleted(null)
    setFile(nextFile)
  }

  const reply = completed?.file === file ? completed.reply : null

  return (
    <div className="space-y-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept=".epub,application/epub+zip"
        formats=".epub"
        icon={FileCheck}
        labels={messages}
        onFile={selectFile}
      />
      {file && !reply && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
          <p role="status" className="flex items-center gap-2 text-sm">
            <Spinner aria-hidden="true" />
            {messages.checking}
          </p>
          <Button variant="outline" onClick={() => selectFile(null)}>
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
      {file && reply && reply !== "failed" && (
        <Report
          fileName={file.name}
          validation={reply}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
