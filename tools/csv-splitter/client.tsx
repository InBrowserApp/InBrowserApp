import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText, Scissors } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import type { Reply, Request } from "./worker"

export type Messages = typeof english

type Status = Reply | { kind: "working" } | null

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const worker = useRef<Worker | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [rows, setRows] = useState("1000")
  const [status, setStatus] = useState<Status>(null)
  const busy = status?.kind === "working"
  const ready = status?.kind === "ready" ? status : null
  const error =
    status && status.kind !== "working" && status.kind !== "ready"
      ? status.kind
      : null
  const number = new Intl.NumberFormat(lang)

  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file || worker.current) return
    try {
      const next = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = next
      setStatus({ kind: "working" })
      const finish = (reply: Reply) => {
        if (worker.current !== next) return
        stop()
        setStatus(reply)
      }
      next.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
      next.onerror = () => finish({ kind: "failed" })
      next.postMessage({ file, limit: Number(rows) } satisfies Request)
    } catch {
      stop()
      setStatus({ kind: "failed" })
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <div>
        <FileDropPicker
          name={file?.name ?? ""}
          accept=".csv,text/csv"
          formats=".csv"
          icon={FileText}
          labels={{
            chooseFile: m.choose,
            changeFile: m.replace,
            dropHint: m.drop,
          }}
          onFile={(next) => {
            stop()
            setFile(next)
            setStatus(null)
          }}
        />
      </div>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <form className="grid min-w-0 gap-3" onSubmit={submit} noValidate>
            <div className="grid gap-2">
              <Label htmlFor={id}>{m.rows}</Label>
              <Input
                id={id}
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                dir="ltr"
                value={rows}
                disabled={busy}
                aria-invalid={error === "invalidLimit" || undefined}
                aria-describedby={
                  error === "invalidLimit"
                    ? `${id}-hint ${id}-error`
                    : `${id}-hint`
                }
                onChange={(event) => {
                  setRows(event.currentTarget.value)
                  setStatus(null)
                }}
              />
              <p id={`${id}-hint`} className="text-sm text-muted-foreground">
                {m.hint}
              </p>
            </div>
            {error && (
              <p
                role="alert"
                id={`${id}-error`}
                className="text-sm text-destructive"
              >
                {m[error]}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                type="submit"
                disabled={!file || busy}
                className="min-h-10"
              >
                {busy ? (
                  <Spinner aria-hidden="true" data-icon="inline-start" />
                ) : (
                  <Scissors aria-hidden="true" data-icon="inline-start" />
                )}
                {busy ? m.splitting : m.split}
              </Button>
              {busy && (
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-10"
                  onClick={() => {
                    stop()
                    setStatus(null)
                  }}
                >
                  {m.cancel}
                </Button>
              )}
            </div>
          </form>
          {ready && (
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-t pt-4">
              <div role="status">
                <p className="text-sm font-medium">{m.ready}</p>
                <dl className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <div>
                    <dt className="inline">{m.totalRows} </dt>
                    <dd className="inline font-medium text-foreground">
                      <bdi>{number.format(ready.rows)}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="inline">{m.files} </dt>
                    <dd className="inline font-medium text-foreground">
                      <bdi>{number.format(ready.count)}</bdi>
                    </dd>
                  </div>
                </dl>
              </div>
              <DocumentDownload
                file={ready.zip}
                filename={ready.filename}
                label={m.download}
                focusOnReady
              />
            </div>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
