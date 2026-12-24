import { actions, panel } from "./style"
import { useState, useMemo, useId } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser } from "@workspace/ui/icons"
import { limit, separators, read } from "@tool/csv-duplicate-remover/read"
import { headers, pivot, operations, type Options } from "./core/pivot"
import { serializeCsvRow } from "@workspace/record-csv/table"
import { Results } from "./results"
import type english from "./messages/en.json"
export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
    await file.arrayBuffer()
  )
}
export default function PivotTableGenerator({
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
  const [sample, setSample] = useState(false)
  const [fileError, setFileError] = useState("")
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(decode)
  function edit(value: string, name = "") {
    setFilename(name)
    task.cancel()
    setSource(value)
    setReading(false)
    setFileError("")
    if (!value || name) setSample(false)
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
  const names = data && headers(data)
  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : data && !names
      ? m.headers
      : ""
  const clear = !!filename || !!source || !!fileError || reading
  const detected = Object.entries(separators).find(
    ([, v]) => v === parsed?.format?.delimiter
  )?.[0] as keyof typeof separators | undefined
  const ready = data && names && !reading
  return (
    <div
      className={
        "grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] " +
        (ready ? "lg:grid-cols-2" : "grid-cols-1")
      }
    >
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
                    : [
                        [m.region, m.item, m.quantity],
                        [m.north, m.tea, "2"],
                        [m.south, m.coffee, "4"],
                        [m.north, m.coffee, "3"],
                        [m.north, m.tea, "5"],
                      ]
                        .map((r) => serializeCsvRow(r, ","))
                        .join("\n")
                )
                setSample(!clear)
                setDelimiter("")
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {!ready && <p className="text-sm text-muted-foreground">{m.empty}</p>}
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
      </div>
      {ready && (
        <Builder
          key={JSON.stringify(names)}
          names={names}
          records={data}
          m={m}
          lang={lang}
          sample={sample && names.length === 3}
        />
      )}
    </div>
  )
}

function Builder({
  m,
  lang,
  names,
  records,
  sample,
}: {
  m: Messages
  lang: string
  names: string[]
  records: string[][]
  sample: boolean
}) {
  const [settings, set] = useState<Options>({
    row: 0,
    column: sample ? 1 : -1,
    operation: sample ? "sum" : "count",
    measure: names.length - 1,
    decimal: ".",
  })
  const { row, column, operation, decimal } = settings
  const result = pivot(records, names, settings, m)
  function field(key: "row" | "column" | "measure") {
    return (
      <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
        {m[key]}
        <select
          className={select}
          value={settings[key]}
          onChange={(e) => {
            const value = Number(e.target.value)
            set({
              ...settings,
              column: key === "row" && value === column ? -1 : column,
              [key]: value,
            })
          }}
        >
          {key === "column" && <option value={-1}>{m.none}</option>}
          {names.map((name, i) => (
            <option key={i} value={i} disabled={key === "column" && row === i}>
              {name}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <>
      <div className={panel}>
        <h2 className="font-medium">{m.title}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("row")}
          {field("column")}
          <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
            {m.operation}
            <select
              className={select}
              value={operation}
              onChange={(e) =>
                set({
                  ...settings,
                  operation: e.target.value as Options["operation"],
                })
              }
            >
              {operations.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
          {operation !== "count" && (
            <>
              {field("measure")}
              <label className="grid min-w-0 gap-1 text-sm font-medium">
                {m.decimal}
                <select
                  className={select}
                  value={decimal}
                  onChange={(e) =>
                    set({ ...settings, decimal: e.target.value })
                  }
                >
                  <option value=".">1.25</option>
                  <option value=",">1,25</option>
                </select>
              </label>
            </>
          )}
        </div>
        {result.error && (
          <p role="alert" className="text-sm text-destructive">
            {result.error === "wide"
              ? m.wide
              : m.number.replace("{n}", result.record.toLocaleString(lang))}
          </p>
        )}
      </div>
      {result.table && (
        <Results m={m} table={result.table} summary={result.summary} />
      )}
    </>
  )
}
