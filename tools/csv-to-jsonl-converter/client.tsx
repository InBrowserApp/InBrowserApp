import { useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { separators } from "@workspace/record-csv/separators"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { convert } from "./core/jsonl"
import { limit } from "./limit"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = `sku,title,qty
001,"Tea, green",2
002,Coffee,0`
const initial = { source: "", delimiter: "", header: true, infer: false }
type Result = ReturnType<typeof convert>
const previewLimit = 16384
function preview(text: string, length: number) {
  return text.slice(0, length).replace(/[\ud800-\udbff]$/, "")
}
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export default function CsvToJsonlConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState(initial)
  const { source, delimiter, header, infer } = input
  const [outcome, setOutcome] = useState<
    Result | "working" | "large" | "fileError" | "conversionError"
  >(null)
  const status = typeof outcome === "string" ? outcome : undefined
  const parsed = typeof outcome === "string" ? null : outcome
  const task = useTextFileImport(decode)
  const worker = useWorkerTask<Parameters<typeof convert>, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const result = parsed?.error ? null : parsed
  const n = (value: number) => value.toLocaleString(lang)
  const error =
    parsed?.error === "uneven"
      ? m.uneven.replace("{n}", n(parsed.row))
      : parsed?.error
        ? m[parsed.error]
        : ""
  const detected = Object.entries(separators).find(
    ([, value]) => value === parsed?.delimiter
  )?.[0] as keyof typeof separators | undefined
  function edit(change: Partial<typeof initial>) {
    task.cancel()
    const next = { ...input, ...change }
    setInput(next)
    if (!next.source || next.source.length > limit) {
      worker.cancel()
      setOutcome(next.source ? { error: "large" } : null)
      return
    }
    setOutcome("working")
    worker.run(
      [next.source, next.delimiter, next.header, next.infer],
      setOutcome,
      () => setOutcome("conversionError")
    )
  }
  function open(file: File) {
    worker.cancel()
    if (file.size > limit) {
      task.cancel()
      setOutcome("large")
      return
    }
    setOutcome("working")
    void task.read(
      file,
      (text) =>
        edit({
          source: text,
          delimiter: /\.tsv$/i.test(file.name) ? "\t" : "",
        }),
      () => setOutcome("fileError")
    )
  }
  function download(text: string) {
    downloadBlob(
      new Blob([text], { type: "application/x-ndjson;charset=utf-8" }),
      "records.jsonl"
    )
  }
  const partial = source.length > previewLimit
  const clear = !!(source || status)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                flushSync(() =>
                  edit({ ...initial, source: clear ? "" : sample })
                )
                editor.current?.focus()
                if (!clear) editor.current?.select()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          ref={editor}
          id={id}
          className="field-sizing-fixed h-48 font-mono placeholder:font-sans"
          placeholder={m.placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          dir={source ? "ltr" : undefined}
          // Match the textarea's LF-only value so blur cannot rewrite imported CRLF data.
          readOnly={partial}
          value={(partial ? preview(source, 4096) : source).replace(
            /\r\n?/g,
            "\n"
          )}
          onChange={(e) => edit({ source: e.target.value })}
          onPaste={(e) => {
            // Avoid laying out thousands of lines before React can bound the preview.
            const text = e.clipboardData.getData("text/plain")
            if (partial || text.length <= previewLimit) return
            e.preventDefault()
            const { value, selectionStart, selectionEnd } = e.currentTarget
            edit({
              source:
                value.slice(0, selectionStart) +
                text +
                value.slice(selectionEnd),
            })
          }}
          aria-invalid={!!error}
          aria-describedby={
            [partial && id + "partial", error && id + "error"]
              .filter(Boolean)
              .join(" ") || undefined
          }
        />
        {partial && (
          <p id={id + "partial"} className="text-sm text-muted-foreground">
            {m.inputPreview}
          </p>
        )}
        {status && status !== "working" && (
          <div className={actions + " justify-between"}>
            <p role="alert" className="text-sm text-destructive">
              {m[status]}
            </p>
            {status !== "conversionError" && (
              <Button size="sm" variant="outline" onClick={() => edit({})}>
                {m.close}
              </Button>
            )}
          </div>
        )}
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            {m.separator}
            <select
              className={select}
              value={delimiter}
              onChange={(e) => edit({ delimiter: e.target.value })}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                  {!delimiter && !value && detected ? " · " + m[detected] : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 self-end text-sm">
            <input
              type="checkbox"
              checked={header}
              className="size-4 shrink-0 accent-primary"
              onChange={(e) => edit({ header: e.target.checked })}
            />
            {m.header}
          </label>
        </div>
        <div className="grid gap-1">
          <label className="flex min-h-10 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={infer}
              className="size-4 shrink-0 accent-primary"
              aria-describedby={id + "hint"}
              onChange={(e) => edit({ infer: e.target.checked })}
            />
            {m.infer}
          </label>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
      </section>
      <section className={panel} aria-busy={status === "working"}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id + "output"}>
            {m.output}
          </label>
          <div className={actions}>
            <ToolCopyButton
              key={result?.text}
              value={result?.text ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              size="sm"
              disabled={!result}
              onClick={() => download(result!.text)}
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        <Textarea
          dir={result ? "ltr" : undefined}
          id={id + "output"}
          className="field-sizing-fixed h-80 font-mono placeholder:font-sans"
          readOnly
          value={preview(result?.text ?? "", previewLimit)}
          placeholder={status === "working" ? m.working : m.empty}
          spellCheck={false}
        />
        {result && (
          <>
            <p role="status" className="text-sm tabular-nums">
              {m.count
                .replace("{rows}", n(result.rows))
                .replace("{columns}", n(result.columns))}
            </p>
            {result.text.length > previewLimit && (
              <p className="text-sm text-muted-foreground">{m.preview}</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
