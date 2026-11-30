import { useEffect, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileArchive, Mails } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleMailbox } from "./sample"
import type messages from "./messages/en.json"
import type { Reply } from "./worker"

type Job = { file: File } & (Reply | { kind: "indexing" })

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof messages
}) {
  const [job, setJob] = useState<Job | null>(null)
  const file = job?.file
  const busyLabel =
    job?.kind === "indexing"
      ? m.indexing
      : job?.kind === "converting"
        ? m.converting
        : ""
  const messageCount =
    job?.kind === "ready"
      ? `${m.messageCount} (${new Intl.NumberFormat(lang).format(job.count)})`
      : ""
  function choose(file: File) {
    setJob({ file, kind: "indexing" })
  }

  useEffect(() => {
    if (!file) return
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    })
    function update(reply: Reply) {
      setJob((current) =>
        current?.file === file ? { file, ...reply } : current
      )
      if (reply.kind !== "converting") worker.terminate()
    }
    worker.onmessage = ({ data }: MessageEvent<Reply>) => update(data)
    worker.onerror = () => update({ kind: "failed" })
    worker.postMessage(file)
    return () => worker.terminate()
  }, [file])

  return (
    <div className="grid gap-3">
      <p role="status" className="sr-only">
        {messageCount ? `${m.ready}. ${messageCount}` : busyLabel}
      </p>
      <FileDropPicker
        name={file?.name ?? ""}
        accept=""
        formats=".mbox"
        icon={Mails}
        labels={m}
        example={{ label: m.sample, onClick: () => choose(sampleMailbox()) }}
        onFile={choose}
      />
      {job?.kind === "indexing" || job?.kind === "converting" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p aria-hidden="true" className="flex items-center gap-2 text-sm">
                <Spinner aria-hidden="true" />
                {busyLabel}
              </p>
              <Button variant="outline" onClick={() => setJob(null)}>
                {m.cancel}
              </Button>
            </div>
            {job.kind === "converting" && (
              <progress
                className="h-2 w-full accent-primary"
                aria-label={m.converting}
                max={100}
                value={job.percent}
              />
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : job?.kind === "ready" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="flex-row flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3" aria-hidden="true">
              <FileArchive className="size-5 shrink-0" />
              <div>
                <p className="font-medium">{m.ready}</p>
                <p className="text-sm text-muted-foreground">{messageCount}</p>
              </div>
            </div>
            <Button
              className="min-h-11 w-full sm:w-auto"
              onClick={() =>
                downloadBlob(
                  job.zip,
                  `${job.file.name.replace(/\.mbox$/i, "") || "mailbox"}-eml.zip`
                )
              }
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </Button>
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : job ? (
        <Alert variant="destructive">
          <AlertDescription>{m[job.kind]}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  )
}
