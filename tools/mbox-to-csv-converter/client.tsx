import { useEffect, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, Mails } from "@workspace/ui/icons"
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
  const labels = [m.date, m.from, m.to, m.subject, m.messageId]
  const busy = job?.kind === "indexing"
  const busyFile = busy ? job.file : undefined
  const busyLabel = busy ? m.indexing : ""
  const messageCount =
    job?.kind === "ready"
      ? `${m.messageCount} (${new Intl.NumberFormat(lang).format(job.count)})`
      : ""
  function choose(file: File) {
    setJob({ file, kind: "indexing" })
  }

  useEffect(() => {
    if (!busyFile) return
    const file = busyFile
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    })
    function update(reply: Reply) {
      setJob((current) =>
        current?.file === file ? { file, ...reply } : current
      )
    }
    worker.onmessage = ({ data }: MessageEvent<Reply>) => update(data)
    worker.onerror = () => update({ kind: "failed" })
    worker.postMessage(file)
    return () => worker.terminate()
  }, [busyFile])

  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p role="status" className="sr-only">
        {messageCount ? `${messageCount}` : busyLabel}
      </p>
      <FileDropPicker
        name={job?.file.name ?? ""}
        accept=""
        formats=".mbox"
        icon={Mails}
        labels={m}
        example={{ label: m.sample, onClick: () => choose(sampleMailbox()) }}
        onFile={choose}
      />
      {busy ? (
        <div className="flex items-center justify-between gap-3">
          <p aria-hidden="true" className="flex items-center gap-2 text-sm">
            <Spinner aria-hidden="true" />
            {busyLabel}
          </p>
          <Button variant="outline" onClick={() => setJob(null)}>
            {m.cancel}
          </Button>
        </div>
      ) : job?.kind === "ready" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium">{messageCount}</p>
              <Button
                className="min-h-11 w-full sm:w-auto"
                onClick={() =>
                  downloadBlob(
                    job.csv,
                    `${job.file.name.replace(/\.mbox$/i, "") || "mailbox"}.csv`
                  )
                }
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            </div>
            <div>
              <h2 className="font-medium">{m.preview}</h2>
              {job.count > job.preview.length && (
                <p className="text-sm text-muted-foreground">{m.limited}</p>
              )}
            </div>
            <table
              className="block w-full table-fixed text-start text-sm md:table"
              aria-label={m.preview}
            >
              <thead className="hidden md:table-header-group">
                <tr>
                  {labels.map((label) => (
                    <th
                      key={label}
                      className="pe-3 pb-2 text-start font-medium text-muted-foreground"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {job.preview.map((row, i) => (
                  <tr key={i} className="block border-t py-2 md:table-row">
                    {row.map((value, j) => (
                      <td
                        key={j}
                        className="grid grid-cols-[30%_1fr] gap-2 py-1 align-top md:table-cell md:py-3 md:pe-3"
                      >
                        <span className="text-muted-foreground md:hidden">
                          {labels[j]}
                        </span>
                        <bdi className="line-clamp-4">{value || "—"}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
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
