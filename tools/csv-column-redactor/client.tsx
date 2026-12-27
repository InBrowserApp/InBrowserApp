import { actions, panel, select } from "@tool/unpivot-csv/style"
import { useCallback, useState, useId } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser } from "@workspace/ui/icons"
import { limit, separators, read } from "@tool/csv-duplicate-remover/read"
import { headers } from "@tool/unpivot-csv/table"
import { serializeCsvRow } from "@workspace/record-csv/table"
import { Results } from "@tool/unpivot-csv/results"
import { redact, choices, type Rules } from "./core/redact"
import type english from "./messages/en.json"
export type Messages = typeof english
async function decode(file: File) {
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(await file.arrayBuffer())
  if (!text.trim() || text.includes("\0")) throw new Error("invalid")
  return text
}
function sheet(source: string, delimiter = "", filename = "") {
  const parsed = read(source, delimiter)
  const names = parsed?.records && headers(parsed.records)
  return { source, filename, delimiter, parsed, names }
}

export default function CsvColumnRedactor({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [current, setCurrent] = useState(() => sheet(""))
  const [pending, setPending] = useState<ReturnType<typeof sheet>>()
  const { filename, source, delimiter, parsed, names } = pending ?? current
  const hydrate = useCallback((node: HTMLTextAreaElement | null) => {
    if (node?.value) setCurrent(sheet(node.value))
  }, [])
  const [rules, setRules] = useState<Rules>({})
  const example = [
    [m.customer, m.email, m.order],
    ["Mina", "mina@example.com", "A100"],
    ["Leo", "leo@example.com", "A101"],
    ["Mina", "mina@example.com", "A102"],
  ]
    .map((r) => serializeCsvRow(r, ","))
    .join("\n")

  const [fileError, setFileError] = useState("")
  const [reading, setReading] = useState(false)
  const task = useTextFileImport(decode)
  function edit(next: ReturnType<typeof sheet>, actions: Rules = {}) {
    task.cancel()
    setReading(false)
    setFileError("")
    // Keep the active table and its rules until a replacement parses correctly.
    if (next.filename && current.names && !next.names) {
      setPending(next)
      return
    }
    setPending(undefined)
    setCurrent(next)
    setRules(actions)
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
        edit(sheet(text, /\.tsv$/i.test(file.name) ? "\t" : "", file.name))
      },
      () => {
        setReading(false)
        setFileError(m.fileError)
      }
    )
  }
  const data = parsed?.records
  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : !names && (data || filename)
      ? m.headers
      : ""
  const clear = !!filename || !!source || !!fileError || reading
  const detected = Object.entries(separators).find(
    ([, v]) => v === parsed?.format?.delimiter
  )?.[0] as keyof typeof separators | undefined
  const ready = names && !reading && !fileError
  const output = ready && data ? redact(data, rules) : undefined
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
                if (clear) edit(sheet(""))
                else edit(sheet(example), { 0: "alias", 1: "remove" })
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {!names && !error && (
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
            wrap="off"
            autoComplete="off"
            placeholder={m.placeholder}
            className="field-sizing-fixed h-44 font-mono"
            value={source}
            onChange={(e) => edit(sheet(e.target.value, delimiter))}
            aria-invalid={!!error}
            aria-describedby={error ? id + "error" : undefined}
          />
        )}
        {(fileError || error) && (
          <div className={actions}>
            <p
              role="alert"
              className="text-sm text-destructive"
              id={id + "error"}
            >
              {fileError || error}
            </p>
            {current.names && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setPending(undefined)
                  setFileError("")
                }}
              >
                {m.back}
              </Button>
            )}
          </div>
        )}
        <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
          {m.separator}
          <select
            className={select}
            value={delimiter}
            onChange={(e) => {
              edit(sheet(source, e.target.value, filename))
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
        <section className={panel}>
          <h2 className="font-medium">{m.rules}</h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <div className="grid max-h-80 gap-3 overflow-y-auto p-1">
            {names.map((name, i) => (
              <label
                key={i}
                className="grid min-w-0 items-center gap-1 text-sm font-medium sm:grid-cols-2 sm:gap-3"
              >
                <bdi className="whitespace-pre-wrap">{name}</bdi>
                <select
                  className={select}
                  value={rules[i] ?? "keep"}
                  onChange={(e) =>
                    setRules({ ...rules, [i]: choices[e.target.selectedIndex] })
                  }
                >
                  {choices.map((k) => (
                    <option key={k} value={k}>
                      {m[k]}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          {output?.error ? (
            <p
              role="status"
              className={
                output.error === "none"
                  ? "text-sm text-muted-foreground"
                  : "text-sm text-destructive"
              }
            >
              {m[output.error]}
            </p>
          ) : (
            <p className="text-sm">{m.privacy}</p>
          )}
        </section>
      )}
      {output?.table && (
        <Results
          m={m}
          table={output.table}
          filename="redacted.csv"
          summary={
            m.rows + " · " + (output.table.length - 1).toLocaleString(lang)
          }
        />
      )}
    </div>
  )
}
