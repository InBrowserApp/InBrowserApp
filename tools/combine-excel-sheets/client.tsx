import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, type Sheet } from "./core/layout"
import type { Reply } from "./worker"
import type en from "./messages/en.json"

export type Messages = typeof en
const available = (sheets: Sheet[]) =>
  sheets.filter((s) => !s.issue).map((s) => s.name)

export default function CombineExcelSheets({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const worker = useRef<Worker | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [sheets, setSheets] = useState<Sheet[]>([])
  const [selection, setSelection] = useState<string[]>([])
  const [source, setSource] = useState(false)
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])

  function select(next: File | null) {
    stop()
    setSheets([])
    setSelection([])
    setSource(false)
    setFile(next)
    setError("")
    setBusy(false)
    if (!next) return
    if (!next.size || !/\.xlsx$/i.test(next.name)) {
      setError(m.invalid)
      return
    }
    const failed = () => {
      stop()
      setBusy(false)
      setSheets([])
      setError(m.engineUnavailable)
    }
    try {
      const job = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = job
      job.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (worker.current !== job) return
        setBusy(false)
        if ("error" in data) setError(m[data.error])
        else if ("sheets" in data) {
          setSheets(data.sheets)
          setSelection(available(data.sheets))
        } else downloadBlob(data.blob, "combined.xlsx")
      }
      job.onerror = job.onmessageerror = () => {
        if (job === worker.current) failed()
      }
      setBusy(true)
      job.postMessage({ file: next })
    } catch {
      failed()
    }
  }
  const selected = new Set(selection)
  const chosen = sheets.filter((s) => selected.has(s.name))
  const { headers, rows, limit } = layout(chosen, source)
  const preview = headers.slice(0, 12)
  const format = new Intl.NumberFormat(lang).format
  function download() {
    setError("")
    setBusy(true)
    worker.current!.postMessage({ names: chosen.map((s) => s.name), source })
  }
  function choose(names: string[]) {
    setSelection(names)
    setError("")
  }
  return (
    <DocumentWorkspace
      tool="combine-excel-sheets"
      file={file}
      onFile={select}
      accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      lang={lang}
      fitContent
      active={sheets.length > 0}
      messages={m}
    >
      {!file ? (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Table2 aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : null}
      <div className="min-h-0 overflow-auto group-data-focus/workspace:flex-1">
        {error ? (
          <Alert className="text-start" variant="destructive">
            <AlertTitle>{m.error}</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
        {sheets.length ? (
          <div className="space-y-3 p-3 text-sm sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h2 className="font-semibold">{m.sheets}</h2>
                <span role="status" className="text-muted-foreground">
                  {m.selected
                    .replace("{selected}", format(chosen.length))
                    .replace("{total}", format(sheets.length))}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-auto min-h-8 max-w-full whitespace-normal"
                  disabled={busy}
                  onClick={() => choose(available(sheets))}
                >
                  {m.all}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-auto min-h-8 max-w-full whitespace-normal"
                  disabled={busy || !chosen.length}
                  onClick={() => choose([])}
                >
                  {m.none}
                </Button>
              </div>
            </div>
            <div className="max-h-80 divide-y overflow-auto rounded-lg border group-data-focus/workspace:max-h-[55dvh]">
              {sheets.map(({ name, issue, rows }) => (
                <Label
                  key={name}
                  className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-2 font-normal hover:bg-muted/60 has-disabled:cursor-default has-data-checked:bg-muted/40"
                >
                  <Checkbox
                    checked={selected.has(name)}
                    disabled={busy || !!issue}
                    onCheckedChange={(v) =>
                      choose(
                        v
                          ? [...selection, name]
                          : selection.filter((n) => n !== name)
                      )
                    }
                  />
                  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                    <bdi className="font-medium wrap-anywhere">{name}</bdi>
                    <span className="text-xs text-muted-foreground sm:ms-auto">
                      {issue
                        ? m[issue]
                        : m.rows.replace("{count}", format(rows))}
                    </span>
                  </span>
                </Label>
              ))}
            </div>
            <Label className="flex min-h-10 cursor-pointer items-center gap-2">
              <Checkbox
                checked={source}
                disabled={busy}
                onCheckedChange={(v) => {
                  setSource(v === true)
                  setError("")
                }}
              />
              {m.source}
            </Label>
            {chosen.length < 2 ? (
              <p role="status">{m.need}</p>
            ) : limit ? (
              <p role="alert" className="text-destructive">
                {m.limit}
              </p>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div role="status" className="font-medium">
                    {m.rows.replace("{count}", format(rows))} ·{" "}
                    {m.columns.replace("{count}", format(headers.length))}
                  </div>
                  {!busy && (
                    <Button
                      onClick={download}
                      className="h-auto min-h-11 max-w-full whitespace-normal"
                    >
                      <Download aria-hidden="true" />
                      {m.download}
                    </Button>
                  )}
                </div>
                <p className="text-muted-foreground">{m.note}</p>
                <div className="max-h-64 overflow-auto rounded-lg border">
                  <table className="w-full text-start text-sm">
                    <caption className="p-2 text-start text-muted-foreground">
                      {m.preview}
                    </caption>
                    <thead className="sticky top-0 bg-muted">
                      <tr>
                        {preview.map((title) => (
                          <th
                            key={title}
                            scope="col"
                            className="max-w-56 truncate px-3 py-2 text-start"
                            title={title}
                          >
                            <bdi>{title}</bdi>
                          </th>
                        ))}
                        {headers.length > preview.length && <th>…</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {chosen.map((s) => (
                        <tr key={s.name} className="border-t">
                          {preview.map((title, i) => {
                            const value =
                              source && i === 0 ? s.name : s.sample.get(title)
                            return (
                              <td
                                key={title}
                                className="max-w-56 truncate px-3 py-2"
                                title={value}
                              >
                                <bdi>{value}</bdi>
                              </td>
                            )
                          })}
                          {headers.length > preview.length && <td>…</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        ) : null}
        {busy ? (
          <div
            role="status"
            className="flex flex-wrap items-center justify-center gap-2 p-4 text-sm"
          >
            <Spinner aria-hidden="true" />
            {sheets.length ? m.working : m.opening}
            <Button variant="outline" onClick={() => select(null)}>
              {m.cancel}
            </Button>
          </div>
        ) : null}
      </div>
    </DocumentWorkspace>
  )
}
