import { useCallback, useId, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, Sparkles } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit, parse, separators } from "@workspace/record-csv/grid"
import { alignments, defaults, format } from "./core/latex"
import type Messages from "./messages/en.json"

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function CsvToLatexTable({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [delimiter, setDelimiter] = useState("")
  const [options, setOptions] = useState(defaults)
  const [status, setStatus] = useState<
    "reading" | "large" | "fileError" | null
  >(null)
  const task = useTextFileImport(decode)
  const input = useRef<HTMLTextAreaElement | null>(null)
  const syncEarlyPaste = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node?.value) setSource(node.value)
  }, [])
  function edit(text: string) {
    task.cancel()
    setStatus(null)
    setSource(text)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (text) => {
        setSource(text)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
        setStatus(null)
      },
      () => setStatus("fileError")
    )
  }
  const parsed = useMemo(
    () => (status ? null : parse(source, delimiter)),
    [source, delimiter, status]
  )
  const error =
    status && status !== "reading"
      ? m[status]
      : parsed?.error === "uneven"
        ? m.uneven.replace("{row}", parsed.row.toLocaleString(lang))
        : parsed?.error
          ? m[parsed.error]
          : ""
  const result = parsed?.records ? parsed : null
  const table = useMemo(
    () => (result ? format(result.records, options) : ""),
    [result, options]
  )
  const separator = Object.entries(separators).find(
    ([, d]) => d === result?.delimiter
  )?.[0] as keyof typeof separators | undefined
  const clear = source || status
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id}>
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              size="sm"
              accept=".csv,.tsv,.txt,text/plain,text/csv,text/tab-separated-values"
              label={m.open}
              onFile={open}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                flushSync(() => {
                  setOptions(defaults)
                  setDelimiter("")
                  edit(
                    clear
                      ? ""
                      : `${m.name},${m.price}\n${m.tea},$2\n${m.coffee},$3`
                  )
                })
                input.current?.focus()
                if (!clear) input.current?.select()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          ref={syncEarlyPaste}
          id={id}
          value={source}
          onChange={(e) => edit(e.currentTarget.value)}
          dir={source ? "ltr" : undefined}
          spellCheck={false}
          placeholder={m.placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
          className="field-sizing-fixed h-48 font-mono"
        />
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
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {m.delimiter}
            <select
              className={selectClass}
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {m.align}
            <select
              className={selectClass}
              value={options.align}
              onChange={(e) =>
                setOptions({ ...options, align: e.target.value })
              }
            >
              {Object.entries(alignments).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof alignments]}
                </option>
              ))}
            </select>
          </label>
        </div>
        {(["columnHeaders", "rules"] as const).map((key) => (
          <label key={key} className="flex min-h-9 items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0 accent-primary"
              checked={options[key]}
              onChange={(e) =>
                setOptions({ ...options, [key]: e.target.checked })
              }
            />
            {m[key]}
          </label>
        ))}
      </div>
      <section className={panel} aria-busy={status === "reading"}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id + "output"}>
            {m.code}
          </label>
          <div className={actions}>
            <ToolCopyButton
              key={table}
              value={table}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              variant="default"
              size="default"
            />
            <Button
              variant="outline"
              disabled={!table}
              onClick={() =>
                downloadBlob(
                  new Blob([table], { type: "text/plain;charset=utf-8" }),
                  "table.tex"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        <Textarea
          id={id + "output"}
          readOnly
          dir={table ? "ltr" : undefined}
          spellCheck={false}
          placeholder={m.empty}
          value={table}
          className="field-sizing-fixed h-72 font-mono"
        />
        {status === "reading" && (
          <p role="status" className="text-sm">
            {m.reading}
          </p>
        )}
        {result && separator && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.summary
              .replace("{rows}", result.records.length.toLocaleString(lang))
              .replace("{columns}", result.width.toLocaleString(lang))}{" "}
            · {m[separator]}
          </p>
        )}
        {options.rules && (
          <p className="text-sm text-muted-foreground">
            {m.requires}{" "}
            <code dir="ltr" className="inline-block text-foreground select-all">
              {"\\usepackage{booktabs}"}
            </code>
          </p>
        )}
      </section>
    </div>
  )
}
