import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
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
import type { Sheet, Preview } from "./core/split"
import type { Reply } from "./worker"
import type en from "./messages/en.json"

export type Messages = typeof en
const selectClass =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function SplitExcelByColumn({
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
  const [sheet, setSheet] = useState(0)
  const [column, setColumn] = useState("")
  const [groups, setGroups] = useState<Preview[]>([])
  const current = sheets[sheet]
  const format = new Intl.NumberFormat(lang).format
  function chooseSheet(index: number) {
    setSheet(index)
    setColumn("")
    setError("")
    setGroups([])
  }
  function request(key: string, download = false) {
    setError("")
    if (!download) setGroups([])
    setColumn(key)
    if (!key) return
    setBusy(true)
    worker.current!.postMessage({ sheet, column: Number(key), download })
  }
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])

  function select(next: File | null) {
    stop()
    setSheets([])
    chooseSheet(0)
    setFile(next)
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
          chooseSheet(
            Math.max(
              0,
              data.sheets.findIndex((item) => !item.issue)
            )
          )
        } else if ("groups" in data) setGroups(data.groups)
        else downloadBlob(data.blob, "split-by-column.zip")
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
  const problem = error ? (
    <Alert className="text-start" variant="destructive">
      <AlertTitle>{m.error}</AlertTitle>
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  ) : null
  return (
    <DocumentWorkspace
      tool="split-excel-by-column"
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
        {!current && problem}
        {current && (
          <div className="grid min-w-0 grid-cols-1 gap-4 p-3 text-sm [overflow-wrap:anywhere] sm:p-4">
            <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5 font-medium">
                {m.sheet}
                <select
                  className={selectClass}
                  disabled={busy}
                  value={sheet}
                  onChange={(e) => chooseSheet(Number(e.target.value))}
                >
                  {sheets.map(({ name }, index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid min-w-0 gap-1.5 font-medium">
                {m.column}
                <select
                  className={selectClass}
                  value={column}
                  disabled={busy || !!current.issue}
                  onChange={(e) => request(e.target.value)}
                >
                  <option value="">{m.choose}</option>
                  {current.columns.map((c) => (
                    <option key={c.index} value={c.index}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {problem}
            {current.issue ? (
              <p role="alert" className="text-destructive">
                {m[current.issue]}
              </p>
            ) : (
              <p className="text-muted-foreground">{m.note}</p>
            )}
            {groups.length > 0 && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-medium" role="status">
                    {m.preview} · {format(groups.length)}
                  </h2>
                  <Button
                    className="h-auto min-h-10 max-w-full whitespace-normal"
                    disabled={busy}
                    onClick={() => request(column, true)}
                  >
                    <Download />
                    {m.download}
                  </Button>
                </div>
                <div className="max-h-96 overflow-auto rounded-lg border">
                  <table className="w-full table-fixed text-start text-sm">
                    <thead className="sticky top-0 bg-muted text-xs sm:text-sm">
                      <tr>
                        <th
                          scope="col"
                          className="w-[36%] px-1.5 py-2 text-start font-medium sm:px-2"
                        >
                          {m.value}
                        </th>
                        <th
                          scope="col"
                          className="px-1.5 py-2 text-start font-medium sm:px-2"
                        >
                          {m.filename}
                        </th>
                        <th
                          scope="col"
                          className="w-[22%] px-1.5 py-2 text-end font-medium sm:w-20 sm:px-2"
                        >
                          {m.rows}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {groups.map(({ value, filename, count }) => (
                        <tr key={filename} className="border-t">
                          <td className="px-1.5 py-2 sm:px-2">
                            {value ? (
                              <bdi className="whitespace-pre-wrap">{value}</bdi>
                            ) : (
                              <i className="text-muted-foreground">{m.blank}</i>
                            )}
                          </td>
                          <td className="px-1.5 py-2 sm:px-2">
                            <bdi dir="ltr">{filename}</bdi>
                          </td>
                          <td className="px-2 py-2 text-end tabular-nums">
                            {format(count)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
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
