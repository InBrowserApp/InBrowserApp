import { useId, useState, type FormEvent } from "react"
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
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import {
  limitInBytes,
  normalizeDigits,
} from "@workspace/ui/lib/file-size-input"
import type { SplitMode } from "./core/split"
import { FileText, Scissors, Rows2, HardDrive } from "@workspace/ui/icons"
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
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const [mode, setMode] = useState<SplitMode>("rows")
  const [size, setSize] = useState("5")
  const [unit, setUnit] = useState<"MB" | "KB">("MB")
  const bySize = mode === "bytes"
  const [file, setFile] = useState<File | null>(null)
  const [rows, setRows] = useState("1000")
  const [status, setStatus] = useState<Status>(null)
  const busy = status?.kind === "working"
  const ready = status?.kind === "ready" ? status : null
  const error =
    status && status.kind !== "working" && status.kind !== "ready"
      ? status
      : null
  const invalidLimit =
    error?.kind === "invalidLimit" ||
    error?.kind === "invalidSize" ||
    error?.kind === "tooLarge" ||
    error?.kind === "tooMany"
  const number = new Intl.NumberFormat(lang)
  const count = normalizeDigits(rows)
  const limit = bySize
    ? limitInBytes(size + " " + unit, lang)
    : /^\d+$/.test(count)
      ? Number(count)
      : 0
  const valid = Number.isSafeInteger(limit) && limit > 0
  function resetSplit() {
    task.cancel()
    setStatus(null)
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file || busy) return
    if (!valid) {
      setStatus({ kind: bySize ? "invalidSize" : "invalidLimit" })
      return
    }
    setStatus({ kind: "working" })
    task.run({ file, mode, limit }, setStatus, () =>
      setStatus({ kind: "failed" })
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div>
        <FileDropPicker
          name={file?.name ?? ""}
          accept=".json,.jsonl,.ndjson,application/json,application/x-ndjson"
          formats=".json, .jsonl, .ndjson"
          icon={FileText}
          labels={{
            chooseFile: m.choose,
            changeFile: m.replace,
            dropHint: m.drop,
          }}
          onFile={(next) => {
            resetSplit()
            setFile(next)
          }}
        />
        <p className="mt-3 text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <form className="grid min-w-0 gap-3" onSubmit={submit} noValidate>
            <ToggleGroup
              type="single"
              aria-label={m.splitBy}
              value={mode}
              variant="outline"
              className="grid w-full grid-cols-2 items-stretch"
              disabled={busy}
              onValueChange={(value) => {
                if (value) {
                  setMode(value as SplitMode)
                  setStatus(null)
                }
              }}
            >
              <ToggleGroupItem
                value="rows"
                className="h-auto min-h-11 min-w-0 gap-2 py-2 wrap-anywhere whitespace-normal max-[360px]:flex-col max-[360px]:gap-1 sm:min-h-9"
              >
                <Rows2 aria-hidden="true" />
                {m.byRows}
              </ToggleGroupItem>
              <ToggleGroupItem
                value="bytes"
                className="h-auto min-h-11 min-w-0 gap-2 py-2 wrap-anywhere whitespace-normal max-[360px]:flex-col max-[360px]:gap-1 sm:min-h-9"
              >
                <HardDrive aria-hidden="true" />
                {m.bySize}
              </ToggleGroupItem>
            </ToggleGroup>
            <div className="grid gap-2">
              <Label htmlFor={id}>{bySize ? m.maxSize : m.rows}</Label>
              <div className="flex min-w-0 gap-2">
                <Input
                  id={id}
                  className="min-h-11 sm:min-h-9"
                  type="text"
                  inputMode={bySize ? "decimal" : "numeric"}
                  dir="ltr"
                  value={bySize ? size : rows}
                  disabled={busy}
                  aria-invalid={invalidLimit || undefined}
                  aria-describedby={
                    invalidLimit
                      ? `${id}-error`
                      : bySize
                        ? `${id}-hint`
                        : undefined
                  }
                  onChange={(event) => {
                    const value = event.currentTarget.value.replace(
                      /[०-९๐-๙]/g,
                      (d) => String(d.charCodeAt(0) - (d < "๐" ? 0x966 : 0xe50))
                    )
                    if (bySize) setSize(value)
                    else setRows(value)
                    setStatus(null)
                  }}
                />
                {bySize && (
                  <select
                    aria-label={m.unit}
                    value={unit}
                    disabled={busy}
                    className="rounded-md border border-input bg-background px-3 text-sm"
                    onChange={(event) => {
                      setUnit(event.currentTarget.value as "MB" | "KB")
                      setStatus(null)
                    }}
                  >
                    <option>MB</option>
                    <option>KB</option>
                  </select>
                )}
              </div>
              {bySize && (
                <p id={`${id}-hint`} className="text-sm text-muted-foreground">
                  {valid && (
                    <bdi className="mb-1 block font-medium text-foreground">
                      {m.bytes.replace("{bytes}", number.format(limit))}
                    </bdi>
                  )}
                  {m.sizeHint}
                </p>
              )}
            </div>
            {error && (
              <p
                role="alert"
                id={`${id}-error`}
                className="text-sm text-destructive"
              >
                {error.kind === "tooLarge"
                  ? m.tooLarge
                      .replace("{row}", number.format(error.row))
                      .replace("{bytes}", number.format(error.bytes))
                  : error.kind === "invalidLine"
                    ? m.invalidLine.replace("{line}", number.format(error.line))
                    : m[error.kind]}
              </p>
            )}
            <div className="flex flex-wrap gap-2 max-sm:[&_button]:flex-1">
              <Button
                variant={ready ? "outline" : "default"}
                type="submit"
                disabled={!file || busy}
                className="h-auto min-h-11 whitespace-normal sm:min-h-9"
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
                  className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                  onClick={resetSplit}
                >
                  {m.cancel}
                </Button>
              )}
            </div>
          </form>
          {ready && (
            <div className="grid min-w-0 gap-3 border-t pt-4 [&_a]:h-auto [&_a]:min-h-11 [&_a]:whitespace-normal sm:[&_a]:min-h-9">
              <div role="status">
                <p className="text-sm font-medium">{m.ready}</p>
                <dl className="mt-1 grid gap-1 text-sm text-muted-foreground">
                  {[
                    [m.totalRows, number.format(ready.rows)],
                    [m.files, number.format(ready.count)],
                    ...(bySize
                      ? [
                          [
                            m.largest,
                            m.bytes.replace(
                              "{bytes}",
                              number.format(ready.largest)
                            ),
                          ],
                        ]
                      : []),
                  ].map(([label, value]) => (
                    <div
                      className="flex items-baseline justify-between gap-2"
                      key={label}
                    >
                      <dt>{label}</dt>
                      <dd className="text-end font-medium text-foreground tabular-nums">
                        <bdi>{value}</bdi>
                      </dd>
                    </div>
                  ))}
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
