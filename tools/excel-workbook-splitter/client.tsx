import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, EyeOff, Table2, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Sheet } from "./core/split"
import type { Reply } from "./worker"
import type en from "./messages/en.json"

export type Messages = typeof en
const visible = (sheets: Sheet[]) =>
  sheets.filter((s) => !s.hidden).map((s) => s.name)

export default function ExcelSplitter({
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
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])

  function select(next: File | null) {
    stop()
    setSheets([])
    setSelection([])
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
          setSelection(visible(data.sheets))
        } else downloadBlob(data.blob, data.filename)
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
  const missing = chosen.reduce((sum, s) => sum + s.missing, 0)
  const format = new Intl.NumberFormat(lang).format
  function download() {
    setError("")
    setBusy(true)
    worker.current!.postMessage({ names: chosen.map((s) => s.name) })
  }
  return (
    <DocumentWorkspace
      tool="excel-workbook-splitter"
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
                  onClick={() => setSelection(visible(sheets))}
                >
                  {m.visible}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-auto min-h-8 max-w-full whitespace-normal"
                  disabled={busy || !chosen.length}
                  onClick={() => setSelection([])}
                >
                  {m.none}
                </Button>
              </div>
            </div>
            <div className="max-h-80 divide-y overflow-auto rounded-lg border group-data-focus/workspace:max-h-[55dvh]">
              {sheets.map(({ name, range, hidden }) => (
                <label
                  key={name}
                  className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-2 hover:bg-muted/60 has-data-checked:bg-muted/40"
                >
                  <Checkbox
                    checked={selected.has(name)}
                    disabled={busy}
                    onCheckedChange={(value) =>
                      setSelection(
                        value
                          ? [...selection, name]
                          : selection.filter((n) => n !== name)
                      )
                    }
                  />
                  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                    <bdi className="font-medium wrap-anywhere">{name}</bdi>
                    {hidden ? (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <EyeOff
                          aria-hidden="true"
                          className="size-3.5 shrink-0"
                        />
                        {hidden === 2 ? m.veryHidden : m.hidden}
                      </span>
                    ) : null}
                    <span className="text-xs text-muted-foreground sm:ms-auto">
                      {range ? (
                        <>
                          <span className="sr-only">{m.range} </span>
                          <bdi dir="ltr" className="font-mono">
                            {range}
                          </bdi>
                        </>
                      ) : (
                        m.empty
                      )}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <div className="space-y-1 text-muted-foreground">
              <p>{m.note}</p>
              <p>{m.hiddenNotice}</p>
            </div>
            {missing ? (
              <Alert className="text-start">
                <TriangleAlert aria-hidden="true" />
                <AlertDescription>
                  {m.missing.replace("{count}", format(missing))}
                </AlertDescription>
              </Alert>
            ) : null}
            {!busy ? (
              <Button
                className="h-auto min-h-9 w-full max-w-full whitespace-normal sm:w-auto"
                disabled={!chosen.length}
                onClick={download}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {chosen.length > 1 ? m.downloadZip : m.download}
              </Button>
            ) : null}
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
