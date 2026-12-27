import { actions, panel, select } from "./style"
import { useCallback, useState, useMemo, useId } from "react"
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
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
    await file.arrayBuffer()
  )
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
  const hydrate = useCallback((node: HTMLTextAreaElement | null) => {
    if (node?.value) setSource(node.value)
  }, [])
  const [header, setHeader] = useState(true)
  const example = [
    ["ID", m.item],
    ["A7", m.tea],
    ["B8", m.coffee],
    ["A7", m.tea],
    ["", m.tea],
  ]
    .map((r) => serializeCsvRow(r, ","))
    .join("\n")

  const [fileError, setFileError] = useState("")
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(decode)
  function edit(value: string, name = "") {
    setFilename(name)
    task.cancel()
    setSource(value)
    setReading(false)
    setFileError("")
  }
  function open(file: File) {
    task.cancel()
    setReading(false)
    setFileError("")
    if (file.size > limit) {
      setFileError(m.large)
      return
    }
    setReading(true)
    void task.read(
      file,
      (text) => {
        if (!text.trim() || text.includes("\0")) {
          setReading(false)
          setFileError(m.fileError)
          return
        }
        edit(text, file.name)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
      },
      () => {
        setReading(false)
        setFileError(m.fileError)
      }
    )
  }
  const parsed = useMemo(() => read(source, delimiter), [source, delimiter])
  const data = parsed?.records

  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : header && data?.length === 1
      ? m.onlyHeader
      : ""
  const clear = !!filename || !!source || !!fileError || reading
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
                edit(clear ? "" : example)
                setHeader(true)
                setDelimiter("")
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {!source && !fileError && !reading && (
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
        {reading && <p role="status">{m.reading}</p>}
        {fileError && (
          <div className={actions}>
            <p role="alert" className="text-sm text-destructive">
              {fileError}
            </p>
            {source && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setFileError("")}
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
      {data && !error && !fileError && !reading && (
        <Results m={m} records={data} header={header} lang={lang} />
      )}
    </div>
  )
}
