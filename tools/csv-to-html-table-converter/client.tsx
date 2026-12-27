import { useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, Sparkles } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { defaults, documentHtml, format, previewRows } from "./core/htable"
import { limit, overLimit, parse, separators } from "@workspace/record-csv/grid"
import { Preview } from "./preview"
import type Messages from "./messages/en.json"

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function CsvToHtmlTable({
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
  const [code, setCode] = useState(false)
  const [fileError, setFileError] = useState("")
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(decode)
  function edit(text: string) {
    task.cancel()
    setReading(false)
    setFileError("")
    setSource(text)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setReading(false)
      setFileError(m.large)
      return
    }
    setReading(true)
    setFileError("")
    void task.read(
      file,
      (text) => {
        setSource(text)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
        setReading(false)
      },
      () => {
        setReading(false)
        setFileError(m.fileError)
      }
    )
  }
  const parsed = useMemo(() => parse(source, delimiter), [source, delimiter])
  const captionError = overLimit(options.caption)
  const result =
    !reading && !fileError && !captionError && parsed?.records ? parsed : null
  const error =
    fileError ||
    (captionError ? m.large : "") ||
    (!reading && parsed?.error
      ? parsed.error === "uneven"
        ? m.uneven.replace("{row}", parsed.row.toLocaleString(lang))
        : m[parsed.error]
      : "")
  const table = useMemo(
    () => (result ? format(result.records, options) : ""),
    [result, options]
  )
  const separator = Object.entries(separators).find(
    ([, d]) => d === result?.delimiter
  )?.[0] as keyof typeof separators | undefined
  const clear = source || fileError || reading || options.caption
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
                edit(
                  clear ? "" : `${m.name},${m.price}\n${m.tea},2\n${m.coffee},3`
                )
                setOptions(defaults)
                setDelimiter("")
                setCode(false)
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          value={source}
          onChange={(e) => edit(e.currentTarget.value)}
          dir="ltr"
          spellCheck={false}
          placeholder={m.placeholder}
          aria-invalid={!!error && !captionError}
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
        <div className="grid gap-3 sm:grid-cols-[2fr_3fr]">
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {m.delimiter}
            <select
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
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
            {m.caption}
            <Input
              dir="auto"
              className="h-11 font-normal"
              aria-invalid={captionError}
              aria-describedby={captionError ? id + "error" : undefined}
              value={options.caption}
              onChange={(e) =>
                setOptions({ ...options, caption: e.target.value })
              }
            />
          </label>
        </div>
        {(["columnHeaders", "rowHeaders"] as const).map((key) => (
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
      <section className={panel} aria-busy={reading}>
        <div className={actions}>
          {[false, true].map((active) => (
            <Button
              key={String(active)}
              variant={code === active ? "secondary" : "ghost"}
              aria-pressed={code === active}
              onClick={() => setCode(active)}
            >
              {active ? m.code : m.preview}
            </Button>
          ))}
        </div>
        {result && separator ? (
          <>
            <p role="status" className="text-sm text-muted-foreground">
              {m.summary
                .replace("{rows}", result.records.length.toLocaleString(lang))
                .replace("{columns}", result.width.toLocaleString(lang))}{" "}
              · {m[separator]}
            </p>
            {code ? (
              <Textarea
                readOnly
                dir="ltr"
                aria-label={m.code}
                value={table}
                spellCheck={false}
                className="field-sizing-fixed h-72 font-mono"
              />
            ) : (
              <>
                <Preview
                  records={result.records}
                  options={options}
                  label={m.preview}
                />
                {result.records.length > previewRows && (
                  <p className="text-sm text-muted-foreground">{m.limited}</p>
                )}
              </>
            )}
          </>
        ) : (
          <p className="rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            {error || reading ? "—" : m.empty}
          </p>
        )}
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
                new Blob([documentHtml(table, options.caption, lang)], {
                  type: "text/html;charset=utf-8",
                }),
                "table.html"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </section>
    </div>
  )
}
