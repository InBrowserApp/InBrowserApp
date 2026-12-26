import { useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { DocumentTextExport } from "@workspace/ui/components/tool/document-text-export"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@workspace/ui/components/ui/empty"
import { FileText, Folder } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type english from "./messages/en.json"
import type { Result } from "./worker"

export type Messages = typeof english
type Output = { text: string; blob: Blob } | { error: string }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [output, setOutput] = useState<Output>()
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(next: File | null) {
    setFile(next)
    setOutput(undefined)
    if (!next) return cancel()
    run(
      next,
      (result) =>
        setOutput(
          "text" in result
            ? {
                text: result.text,
                blob: new Blob([result.text], {
                  type: "text/plain;charset=utf-8",
                }),
              }
            : { error: m[result.error] }
        ),
      () => setOutput({ error: m.engineUnavailable })
    )
  }
  return (
    <DocumentWorkspace
      tool="docx-to-txt-converter"
      file={file}
      onFile={open}
      lang={lang}
      accept=".docx,.docm,.dotx,.dotm"
      active={!!file && (!output || "text" in output)}
      messages={m}
      renderEmpty={(choose) => (
        <Empty className="min-h-60">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription dir="ltr">
              DOCX · DOCM · DOTX · DOTM
            </EmptyDescription>
          </EmptyHeader>
          <Button
            data-file-open
            onClick={choose}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          >
            <Folder data-icon="inline-start" aria-hidden="true" />
            {m.open}
          </Button>
          <EmptyDescription>{m.privacy}</EmptyDescription>
        </Empty>
      )}
    >
      {file &&
        (!output ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 p-6"
          >
            <Spinner aria-hidden="true" />
            {m.converting}
          </p>
        ) : "error" in output ? (
          <div className="grid gap-1 p-4 text-sm text-destructive" role="alert">
            <p className="font-medium">{m.error}</p>
            <p>{output.error}</p>
          </div>
        ) : (
          <>
            <DocumentTextExport
              messages={m}
              blob={output.blob}
              text={output.text}
              filename={fitDownloadName(file.name.replace(/\.[^.]+$/, ".txt"))}
            />
            <p className="shrink-0 border-t p-3 text-sm text-muted-foreground">
              {m.note}
            </p>
          </>
        ))}
    </DocumentWorkspace>
  )
}
