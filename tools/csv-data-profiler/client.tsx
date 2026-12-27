import { flushSync } from "react-dom"
import { actions, panel, select } from "./style"
import { useCallback, useRef, useState, useMemo, useId } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser } from "@workspace/ui/icons"
import { limit, separators, read } from "@tool/csv-duplicate-remover/read"

import { serializeCsvRow } from "@workspace/record-csv/table"
import { Results } from "./results"
import type english from "./messages/en.json"
export type Messages = typeof english
async function decode(file: File) {
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(await file.arrayBuffer())
  if (
    /^\uFEFF?(?:sep=[,;\t|][\r\n])?[\r\n]*$/i.test(text) ||
    text.includes("\0")
  )
    throw new Error("invalid")
  return text
}
export default function CsvDataProfiler({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [filename, setFilename] = useState("")
  const [source, setSource] = useState("")
  const [delimiter, setDelimiter] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const hydrate = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node?.value) setSource(node.value)
  }, [])
  const [header, setHeader] = useState(true)
  const example = () =>
    [
      ["ID", m.item],
      ["A7", m.tea],
      ["B8", m.coffee],
      ["A7", m.tea],
      ["", m.tea],
    ]
      .map((r) => serializeCsvRow(r, ","))
      .join("\n")

  const [status, setStatus] = useState<"large" | "reading" | "fileError">()
  const task = useTextFileImport(decode)
  function edit(value: string, name = "") {
    setFilename(name)
    task.cancel()
    setSource(value)
    setStatus(undefined)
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
        edit(text, file.name)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
      },
      () => setStatus("fileError")
    )
  }
  const parsed = useMemo(
    () => (status ? null : read(source, delimiter)),
    [source, delimiter, status]
  )
  const data = parsed?.records

  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : header && data?.length === 1
      ? m.onlyHeader
      : ""
  const clear = !!source || !!status
  const detected = Object.entries(separators).find(
    ([, v]) => v === parsed?.format?.delimiter
  )?.[0] as keyof typeof separators | undefined
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <div className={panel}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id}>
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values"
              onFile={open}
              size="sm"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                flushSync(() => {
                  edit(clear ? "" : example())
                  setHeader(true)
                  setDelimiter("")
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
        {!parsed && !status && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        {filename ? (
          <output id={id} className="rounded-lg bg-muted p-3 text-sm">
            <bdi>{filename}</bdi>
          </output>
        ) : (
          <Textarea
            ref={hydrate}
            dir="ltr"
            id={id}
            spellCheck={false}
            placeholder={m.placeholder}
            className="field-sizing-fixed h-44 font-mono"
            value={source}
            onChange={(e) => edit(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? id + "error" : undefined}
          />
        )}
        {status === "reading" && <p role="status">{m.reading}</p>}
        {status && status !== "reading" && (
          <div className={actions}>
            <p role="alert" className="text-sm text-destructive">
              {m[status]}
            </p>
            {source && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setStatus(undefined)}
              >
                {m.back}
              </Button>
            )}
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "error"}
          >
            {error}
          </p>
        )}
        <div className="grid items-end gap-2 sm:grid-cols-2">
          <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
            {m.separator}
            <select
              className={select}
              value={delimiter}
              onChange={(e) => {
                setDelimiter(e.target.value)
              }}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                  {!value && !delimiter && detected ? " · " + m[detected] : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={header}
              className="size-4 shrink-0 accent-primary"
              onChange={(e) => setHeader(e.target.checked)}
            />
            {m.header}
          </label>
        </div>
      </div>
      {data && !error && (
        <Results m={m} records={data} header={header} lang={lang} />
      )}
    </div>
  )
}
