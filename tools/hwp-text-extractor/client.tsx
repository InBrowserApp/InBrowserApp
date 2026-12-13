import { useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@workspace/ui/components/ui/alert"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Reply } from "./worker"
import { DocumentTextExport } from "@workspace/ui/components/tool/document-text-export"
import type en from "./messages/en.json"
export type Messages = typeof en

export default function Client({ messages: m }: { messages: Messages }) {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<
    { text: string; blob: Blob } | { error: string } | null
  >(null)
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function select(next: File | null) {
    task.cancel()
    setFile(next)
    setResult(null)
    if (!next) return
    if (!next.size || !/\.hwpx?$/i.test(next.name)) {
      setResult({ error: m.invalid })
      return
    }
    task.run(
      next,
      (reply) => {
        if ("error" in reply) setResult({ error: m[reply.error] })
        else
          setResult({
            text: reply.text,
            blob: new Blob([reply.text], { type: "text/plain;charset=utf-8" }),
          })
      },
      () => setResult({ error: m.engineUnavailable })
    )
  }
  const error = result && "error" in result && result.error
  const output = result && "text" in result && result
  return (
    <DocumentWorkspace
      tool="hwp-text-extractor"
      file={file}
      onFile={select}
      accept=".hwp,.hwpx,application/x-hwp,application/hwp+zip"
      active={Boolean(output)}
      minHeight={540}
      messages={m}
    >
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>{m.error}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      {!file ? (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : null}
      {file && !result ? (
        <p role="status" className="flex items-center justify-center gap-2 p-6">
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      ) : null}
      {output && file ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-auto">
          <div className="flex flex-1 flex-col">
            <DocumentTextExport
              text={output.text}
              blob={output.blob}
              filename={file.name.replace(/\.[^.]+$/, ".txt")}
              messages={m}
            />
          </div>
          <p className="shrink-0 border-t p-3 text-sm text-muted-foreground">
            {m.notice}
          </p>
        </div>
      ) : null}
    </DocumentWorkspace>
  )
}
