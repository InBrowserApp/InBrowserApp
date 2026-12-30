import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, Eraser, Mails } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleMailbox } from "./sample"
import type messages from "./messages/en.json"
import type { Reply } from "./worker"

type Job = { name: string } & (Reply | { kind: "indexing" })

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
  const picker = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const messageCount =
    job?.kind === "ready"
      ? `${m.messageCount} (${new Intl.NumberFormat(lang).format(job.count)})`
      : ""
  function clear() {
    cancel()
    setJob(null)
    picker.current?.focus()
  }
  function choose(file: File) {
    const { name } = file
    setJob({ name, kind: "indexing" })
    run(
      file,
      (reply) => setJob({ name, ...reply }),
      () => setJob({ name, kind: "failed" })
    )
  }

  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p role="status" className="sr-only">
        {busy ? m.indexing : messageCount}
      </p>
      <FileDropPicker
        name={job?.name ?? ""}
        buttonRef={picker}
        accept=""
        formats=".mbox"
        icon={Mails}
        labels={m}
        example={{
          label: m.sample,
          onClick: () => {
            picker.current?.focus()
            choose(sampleMailbox())
          },
        }}
        onFile={choose}
      />
      {busy ? (
        <div className="flex items-center justify-between gap-3">
          <p aria-hidden="true" className="flex items-center gap-2 text-sm">
            <Spinner aria-hidden="true" />
            {m.indexing}
          </p>
          <Button variant="outline" onClick={clear}>
            {m.cancel}
          </Button>
        </div>
      ) : job?.kind === "ready" ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium">{messageCount}</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  className="h-auto min-h-11 whitespace-normal"
                  variant="ghost"
                  onClick={clear}
                >
                  <Eraser aria-hidden="true" />
                  {m.clear}
                </Button>
                <Button
                  className="h-auto min-h-11 whitespace-normal"
                  onClick={() =>
                    downloadBlob(
                      job.csv,
                      fitDownloadName(
                        `${job.name.replace(/\.mbox$/i, "") || "mailbox"}.csv`
                      )
                    )
                  }
                >
                  <Download aria-hidden="true" />
                  {m.download}
                </Button>
              </div>
            </div>
            {job.headersTruncated && (
              <Alert>
                <AlertDescription>{m.headerLimit}</AlertDescription>
              </Alert>
            )}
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
