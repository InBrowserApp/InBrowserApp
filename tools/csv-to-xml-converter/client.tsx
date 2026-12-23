import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Input } from "@workspace/ui/components/ui/input"
import { read, convert, validName, separators, limit } from "./core/xml"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = `sku,title
001,"Tea & coffee, 2 kg"
002,Matcha`
const previewLimit = 16384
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
export default function CsvToXmlConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"large" | "fileError" | "reading">()
  const [root, setRoot] = useState("rows")
  const [row, setRow] = useState("row")
  const [delimiter, setDelimiter] = useState("")
  const [header, setHeader] = useState(true)
  const task = useTextFileImport(decode)
  const parsed = useMemo(() => read(source, delimiter), [source, delimiter])
  const records = parsed?.records
  const n = (value: number) => value.toLocaleString(lang)
  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", n(parsed.row))
      : m[parsed.error]
    : header && records?.length === 1
      ? m.onlyHeader
      : ""
  const invalid = !validName(root) || !validName(row)
  const result = useMemo(
    () =>
      records && !error && !invalid && !status
        ? convert(records, header, root, row)
        : undefined,
    [records, error, invalid, status, header, root, row]
  )
  const detected = Object.entries(separators).find(
    ([, value]) => value === parsed?.delimiter
  )?.[0] as keyof typeof separators | undefined
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
  }
  function open(file: File) {
    task.cancel()
    if (file.size > limit) {
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (text) => {
        edit(text)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
      },
      () => setStatus("fileError")
    )
  }
  function download(text: string) {
    downloadBlob(
      new Blob([text], { type: "application/xml;charset=utf-8" }),
      "records.xml"
    )
  }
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
                edit(clear ? "" : sample)
                setRoot("rows")
                setRow("row")
                setHeader(true)
                setDelimiter("")
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          className="field-sizing-fixed h-48 font-mono"
          placeholder={m.placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          dir="ltr"
          // Match the textarea's LF-only value so blur cannot rewrite imported CRLF data.
          value={source.replace(/\r\n?/g, "\n")}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
        />
        {status && status !== "reading" && (
          <div className={actions + " justify-between"}>
            <p role="alert" className="text-sm text-destructive">
              {m[status]}
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setStatus(undefined)}
            >
              {m.close}
            </Button>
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
              onChange={(e) => setDelimiter(e.target.value)}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                  {!value && detected ? " · " + m[detected] : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 self-end text-sm">
            <input
              type="checkbox"
              checked={header}
              className="size-4 shrink-0 accent-primary"
              onChange={(e) => setHeader(e.target.checked)}
            />
            {m.header}
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["root", "row"] as const).map((key) => {
            const value = key === "root" ? root : row
            return (
              <label
                key={key}
                className="grid min-w-0 content-end gap-1 text-sm font-medium"
              >
                {m[key]}
                <Input
                  className="h-11 font-mono"
                  dir="ltr"
                  value={value}
                  spellCheck={false}
                  autoCapitalize="none"
                  aria-invalid={!validName(value)}
                  aria-describedby={!validName(value) ? id + "name" : undefined}
                  onChange={(e) =>
                    (key === "root" ? setRoot : setRow)(e.target.value)
                  }
                />
              </label>
            )
          })}
        </div>
        {invalid && (
          <p id={id + "name"} className="text-sm text-destructive" role="alert">
            {m.name}
          </p>
        )}
      </section>
      <section className={panel} aria-busy={status === "reading"}>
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
          dir="ltr"
          id={id + "output"}
          className="field-sizing-fixed h-80 font-mono"
          readOnly
          value={result?.text.slice(0, previewLimit) ?? ""}
          placeholder={m.empty}
          spellCheck={false}
        />
        {result === null && (
          <p role="alert" className="text-sm text-destructive">
            {m.big}
          </p>
        )}
        {records && result && (
          <>
            <p role="status" className="text-sm tabular-nums">
              {m.count
                .replace("{rows}", n(records.length - Number(header)))
                .replace("{columns}", n(parsed.columns))}
            </p>
            {result.fallback && (
              <p className="text-sm text-muted-foreground">{m.fallback}</p>
            )}
            {result.text.length > previewLimit && (
              <p className="text-sm text-muted-foreground">{m.preview}</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
