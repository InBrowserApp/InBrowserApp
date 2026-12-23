import { actions, panel } from "./style"
import { useState, useMemo, useId } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser } from "@workspace/ui/icons"
import { limit, separators, partition, read } from "./core/ded"
import { Results } from "./results"
import type english from "./messages/en.json"
export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const check = "size-4 shrink-0 accent-primary"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
    await file.arrayBuffer()
  )
}
export default function CsvDuplicateRemover({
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
  const [header, setHeader] = useState(true)
  const [selection, setSelection] = useState<{
    schema: string
    indices: number[]
  } | null>(null)
  const [last, setLast] = useState(false)
  const [fileError, setFileError] = useState("")
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(decode)
  function edit(value: string, name = "") {
    setFilename(name)
    task.cancel()
    setSource(value)
    setReading(false)
    setFileError("")
    if (!value || name) setSelection(null)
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
  const names = header ? data?.[0] : undefined
  const schema = JSON.stringify([
    parsed?.format?.delimiter,
    names ?? data?.[0]?.length,
  ])
  const columns = selection?.schema === schema ? selection.indices : null
  function setColumns(indices: number[] | null) {
    setSelection(indices ? { schema, indices } : null)
  }
  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : header && data?.length === 1
      ? m.onlyHeader
      : ""
  const result = useMemo(
    () =>
      data && !reading && !error && columns?.length !== 0
        ? partition(header ? data.slice(1) : data, columns, last)
        : null,
    [data, reading, error, columns, last, header]
  )
  const clear = !!filename || !!source || !!fileError || reading
  const detected = Object.entries(separators).find(
    ([, v]) => v === parsed?.format?.delimiter
  )?.[0] as keyof typeof separators | undefined
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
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
                edit(
                  clear
                    ? ""
                    : `ID,${m.item},${m.quantity}\nA7,${m.tea},2\nB8,${m.coffee},1\nA7,${m.tea},5\nB8,${m.coffee},1`
                )
                setHeader(true)
                setDelimiter("")
                setLast(false)
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {filename ? (
          <output id={id} className="rounded-lg bg-muted p-3 text-sm">
            <bdi>{filename}</bdi>
          </output>
        ) : (
          <Textarea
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
        {fileError && (
          <p role="alert" className="text-sm text-destructive">
            {fileError}
          </p>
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
        <label className="flex min-h-9 items-center gap-2 text-sm">
          <input
            className={check}
            type="checkbox"
            checked={header}
            onChange={(e) => {
              setHeader(e.target.checked)
              setColumns(null)
            }}
          />
          {m.header}
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
            {m.separator}
            <select
              className={select}
              value={delimiter}
              onChange={(e) => {
                setDelimiter(e.target.value)
                setColumns(null)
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
          <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
            {m.keep}
            <select
              className={select}
              value={last ? "last" : "first"}
              onChange={(e) => setLast(e.target.value === "last")}
            >
              <option value="first">{m.first}</option>
              <option value="last">{m.last}</option>
            </select>
          </label>
        </div>
        {data && !error && (
          <fieldset className="grid min-w-0 gap-2">
            <legend className="mb-2 text-sm font-medium">{m.match}</legend>
            <div className={actions}>
              {(["all", "selected"] as const).map((k) => {
                const active = (k === "all") === !columns
                return (
                  <Button
                    key={k}
                    variant={active ? "secondary" : "outline"}
                    aria-pressed={active}
                    onClick={() => {
                      if (!active) setColumns(k === "all" ? null : [])
                    }}
                  >
                    {m[k]}
                  </Button>
                )
              })}
            </div>
            {columns && (
              <>
                <div className="grid max-h-56 gap-x-2 overflow-auto p-1 sm:grid-cols-2">
                  {data[0]!.map((_, i) => (
                    <label
                      key={i}
                      className="flex min-h-10 min-w-0 items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={columns.includes(i)}
                        className={check}
                        onChange={(e) =>
                          setColumns(
                            e.target.checked
                              ? [...columns, i]
                              : columns.filter((c) => c !== i)
                          )
                        }
                      />
                      <bdi>
                        {m.column.replace("{n}", (i + 1).toLocaleString(lang))}
                        {names?.[i] && (
                          <>
                            {" "}
                            · <bdi>{names[i]}</bdi>
                          </>
                        )}
                      </bdi>
                    </label>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{m.missing}</p>
              </>
            )}
          </fieldset>
        )}
      </div>
      {result && parsed?.format ? (
        <Results {...{ result, lang, m, names }} format={parsed.format} />
      ) : (
        <p
          aria-busy={reading}
          className="rounded-xl border bg-muted/50 p-6 text-center text-sm text-muted-foreground"
        >
          {columns?.length === 0 ? m.choose : error || reading ? "—" : m.empty}
        </p>
      )}
    </div>
  )
}
