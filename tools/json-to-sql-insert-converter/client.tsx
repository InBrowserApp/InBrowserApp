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
import { limit, convert, validName, type Dialect } from "./core/convert"
import type Messages from "./messages/en.json"
const example = `[
  {"id":1, "name":"O'Neil", "active":true},
  {"id":2, "name":"Maya", "active":false}
]`

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function JsonToSql({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [dialect, setDialect] = useState<Dialect>("SQLite")
  const [target, setTarget] = useState({ table: "users", schema: "" })
  const [status, setStatus] = useState<"reading" | "fileError" | "large">()
  const task = useTextFileImport(decode)
  function edit(text: string) {
    task.cancel()
    setStatus(undefined)
    setSource(text)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(file, edit, () => setStatus("fileError"))
  }
  const invalid = {
    table: !validName(target.table, dialect),
    schema: !!target.schema && !validName(target.schema, dialect),
  }
  const parsed = useMemo(
    () =>
      invalid.table || invalid.schema
        ? undefined
        : convert(source, dialect, target.table, target.schema),
    [source, dialect, target, invalid.table, invalid.schema]
  )
  const reading = status === "reading"
  const result = !status && parsed?.sql ? parsed : null
  const sql = result?.sql ?? ""
  const issue = status ?? parsed?.error
  const error = issue && issue !== "reading" ? m[issue] : ""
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
              accept=".json,application/json,text/plain"
              label={m.openFile}
              onFile={open}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                edit(clear ? "" : example)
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
          placeholder={m.inputHint}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
          className="field-sizing-fixed h-52 font-mono"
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

        <div
          className={actions + " justify-between"}
          role="group"
          aria-label={m.dialect}
        >
          <span className="text-sm font-medium">{m.dialect}</span>
          <div className={actions}>
            {(["SQLite", "PostgreSQL"] as const).map((v) => (
              <Button
                key={v}
                variant={dialect === v ? "default" : "outline"}
                aria-pressed={dialect === v}
                size="sm"
                onClick={() => setDialect(v)}
              >
                {v}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["table", "schema"] as const).map((k) => (
            <div key={k} className="grid content-start gap-1.5">
              <label className="text-sm font-medium" htmlFor={id + k}>
                {m[k]}
              </label>
              <Input
                id={id + k}
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                value={target[k]}
                onChange={(e) => setTarget({ ...target, [k]: e.target.value })}
                aria-invalid={invalid[k]}
                aria-describedby={invalid[k] ? id + "nameError" : undefined}
              />
            </div>
          ))}
        </div>
        {(invalid.table || invalid.schema) && (
          <p
            role="alert"
            id={id + "nameError"}
            className="text-sm text-destructive"
          >
            {m.invalidName}
          </p>
        )}
      </div>
      <section className={panel} aria-busy={reading}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id + "out"}>
            {m.output}
          </label>
          <span role="status" className="text-sm text-muted-foreground">
            {reading
              ? m.reading
              : result
                ? m.summary
                    .replace("{rows}", result.rows.toLocaleString(lang))
                    .replace("{columns}", result.columns.toLocaleString(lang))
                : ""}
          </span>
        </div>
        <Textarea
          id={id + "out"}
          readOnly
          dir="ltr"
          value={sql}
          placeholder={!clear ? m.empty : undefined}
          spellCheck={false}
          className="field-sizing-fixed h-72 font-mono"
        />
        <div className={actions}>
          <ToolCopyButton
            key={sql}
            value={sql}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            size="default"
          />
          <Button
            variant="outline"
            disabled={!sql}
            onClick={() =>
              downloadBlob(
                new Blob([sql], {
                  type: "application/sql;charset=utf-8",
                }),
                "insert.sql"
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
