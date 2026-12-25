import { useEffect, useEffectEvent, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { TableRequest, TableResult } from "@workspace/record-csv/preview"

type Labels =
  | "input"
  | "placeholder"
  | "open"
  | "example"
  | "clear"
  | "output"
  | "table"
  | "choose"
  | "size"
  | "partial"
  | "empty"
  | "none"
  | "large"
  | "grid"
  | "protected"
  | "readError"
  | "error"
  | "copy"
  | "copied"
  | "failed"
  | "download"
const limit = 256 * 1024
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
export function TableCsvConverter<E extends string = never>({
  messages: m,
  sample,
  format,
  createWorker,
}: {
  messages: Record<Labels | E, string>
  sample: string
  format: "html" | "markdown"
  createWorker: () => Worker
}) {
  type Result = TableResult<E>
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [request, setRequest] = useState({ source: "", index: 0 })
  const { source, index } = request
  const hasSource = !!source.trim()
  const [result, setResult] = useState<Result>()
  const labels = result?.labels ?? []
  const current = result && index >= labels.length ? 0 : index
  const [issue, setIssue] = useState<"readError" | "error" | "large">()
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const { run, cancel } = useWorkerTask<TableRequest, Result>(createWorker)
  const convert = useEffectEvent(() => {
    run(request, setResult, () => setIssue("error"))
  })
  useEffect(() => {
    if (reading || !hasSource || issue) return
    const timer = window.setTimeout(convert, 120)
    return () => {
      window.clearTimeout(timer)
      cancel()
    }
  }, [request, hasSource, reading, issue, cancel])
  function edit(value: string, selection = 0) {
    task.cancel()
    setReading(false)
    const large = value.length > limit || new Blob([value]).size > limit
    setIssue(large ? "large" : undefined)
    setRequest({ source: value, index: value.trim() ? selection : 0 })
    setResult(undefined)
  }
  function open(file: File) {
    setResult(undefined)
    setIssue(file.size > limit ? "large" : undefined)
    setReading(file.size <= limit)
    if (file.size > limit) return task.cancel()
    void task.read(file, edit, () => {
      setReading(false)
      setIssue("readError")
    })
  }
  const data = result?.data
  const error = issue ?? result?.error
  const clear = hasSource || reading || issue
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              size="sm"
              accept={
                format === "html"
                  ? ".html,.htm,.txt,text/html,text/plain"
                  : ".md,.markdown,.txt,text/markdown,text/plain"
              }
              onFile={open}
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                edit(clear ? "" : sample)
                area.current?.focus()
              }}
            >
              {clear ? (
                <>
                  <Eraser />
                  {m.clear}
                </>
              ) : (
                <>
                  <BookOpen />
                  {m.example}
                </>
              )}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          ref={area}
          dir="ltr"
          className="field-sizing-fixed h-60 resize-y font-mono lg:h-80"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder={m.placeholder}
          value={source}
          onChange={(e) => edit(e.target.value, current)}
          onPaste={(e) => {
            if (format !== "html") return
            const html = e.clipboardData.getData("text/html")
            if (!/<table[\s>]/i.test(html)) return
            e.preventDefault()
            const target = e.currentTarget
            const replaceAll =
              target.selectionEnd - target.selectionStart === source.length
            target.setRangeText(
              html,
              target.selectionStart,
              target.selectionEnd,
              "end"
            )
            edit(target.value, replaceAll ? 0 : current)
          }}
        />
      </div>
      <div
        className={panel}
        aria-busy={reading || (hasSource && !data && !error)}
      >
        <div className={actions + " justify-between"}>
          <h2 className="font-medium">{m.output}</h2>
          <div className={actions}>
            <ToolCopyButton
              key={data ? "ready" : "empty"}
              value={data?.csv ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              size="sm"
              disabled={!data}
              onClick={() => {
                if (data)
                  downloadBlob(
                    new Blob(["\uFEFF", data.csv], {
                      type: "text/csv;charset=utf-8",
                    }),
                    "table.csv"
                  )
              }}
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {labels.length > 1 && (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.choose}
            <select
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
              value={current}
              onChange={(e) => {
                setRequest({ source, index: Number(e.target.value) })
                setIssue(undefined)
                setResult({ labels })
              }}
            >
              {labels.map((label, i) => (
                <option key={i} value={i}>
                  {m.table.replace("{number}", String(i + 1))}
                  {label && " — " + label}
                </option>
              ))}
            </select>
          </label>
        )}
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        ) : (
          !hasSource &&
          !reading && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        {data && (
          <>
            <p role="status" className="text-sm text-muted-foreground">
              {m.size
                .replace("{rows}", String(data.rows))
                .replace("{columns}", String(data.columns))}
            </p>
            <div
              role="region"
              dir="ltr"
              aria-label={m.output}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of the grid.
              tabIndex={0}
              className="max-h-80 overflow-auto rounded-md focus-visible:ring-2 focus-visible:ring-ring"
            >
              <table className="w-max min-w-full border-collapse text-sm">
                <tbody>
                  {data.preview.map((row, i) => {
                    const Cell = i === 0 && format === "markdown" ? "th" : "td"
                    return (
                      <tr key={i}>
                        {row.map((v, j) => (
                          <Cell
                            scope={Cell === "th" ? "col" : undefined}
                            key={j}
                            dir="auto"
                            className="max-w-56 border px-3 py-2 text-start align-top [overflow-wrap:anywhere] whitespace-pre-wrap"
                          >
                            {v}
                          </Cell>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            {data.rows > data.preview.length && (
              <p className="text-sm text-muted-foreground">{m.partial}</p>
            )}
            {data.protected && <p className="text-sm">{m.protected}</p>}
          </>
        )}
      </div>
    </div>
  )
}
