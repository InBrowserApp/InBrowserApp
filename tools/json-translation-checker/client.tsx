import { useEffect, useId, useMemo, useState, useReducer } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { categories, compare, limit, parse, type Finding } from "./core/check"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4"
const bar =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
const example = {
  source: JSON.stringify(
    {
      greeting: "Hello, {{name}}!",
      menu: { save: "Save", close: "Close" },
      items: "{count} items",
    },
    null,
    2
  ),
  target: JSON.stringify(
    {
      greeting: "Bonjour, {{nom}} !",
      menu: { close: "", back: "Retour" },
      items: "{count} articles",
    },
    null,
    2
  ),
}

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

function useEditor(onChange: () => void) {
  const [text, setText] = useState("")
  const [status, setStatus] = useState<
    "reading" | "large" | "fileError" | "invalid"
  >()
  const task = useTextFileImport(decode)
  const parsed = useMemo(() => parse(text), [text])
  function edit(value: string) {
    task.cancel()
    setStatus(undefined)
    setText(value)
    onChange()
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
      (value) => (value.trim() ? edit(value) : setStatus("invalid")),
      () => setStatus("fileError")
    )
  }
  return {
    text,
    edit,
    open,
    issue: status ?? parsed.error,
    data: status ? undefined : parsed.data,
  }
}

function Report({
  messages: m,
  rows,
}: {
  messages: Messages
  rows: Finding[]
}) {
  const [filter, setFilter] = useState<"all" | Finding["category"]>("all")
  const [count, setCount] = useState(50)
  const groups = useMemo(() => {
    const byCategory: Partial<Record<Finding["category"], Finding[]>> = {}
    for (const row of rows) (byCategory[row.category] ??= []).push(row)
    return byCategory
  }, [rows])
  const visible = filter === "all" ? rows : groups[filter]!
  const report = () =>
    visible
      .map((r) => [r.path, m[r.category], r.detail].filter(Boolean).join("\t"))
      .join("\n")
  return (
    <section className={panel}>
      <div className={bar + " justify-between"}>
        <h2 className="font-medium" aria-live="polite">
          {m.findings} · {rows.length}
        </h2>
        <ToolCopyButton
          key={filter}
          value={report}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      <div className={bar}>
        {(["all", ...categories] as const).map((key) => {
          const matches = key === "all" ? rows : groups[key]
          return (
            matches && (
              <Button
                key={key}
                size="sm"
                variant={filter === key ? "default" : "outline"}
                aria-pressed={filter === key}
                onClick={() => {
                  setFilter(key)
                  setCount(50)
                }}
              >
                {m[key]} · {matches.length}
              </Button>
            )
          )
        })}
      </div>
      <ul className="min-w-0 divide-y">
        {visible.slice(0, count).map((r) => (
          <li
            key={r.path}
            className="grid min-w-0 gap-1 py-3 text-sm [overflow-wrap:anywhere] sm:grid-cols-[1fr_2fr]"
          >
            <span className="text-muted-foreground">{m[r.category]}</span>
            <div className="grid min-w-0 gap-1" dir="ltr">
              <code className="whitespace-pre-wrap select-all">{r.path}</code>
              {r.detail && (
                <code className="text-muted-foreground">{r.detail}</code>
              )}
            </div>
          </li>
        ))}
      </ul>
      {visible.length > count && (
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => setCount(count + 50)}
        >
          {m.more}
        </Button>
      )}
    </section>
  )
}

export default function JsonTranslationChecker({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [revision, changed] = useReducer((n: number) => n + 1, 0)
  const source = useEditor(changed)
  const target = useEditor(changed)
  const blank = !source.text && !target.text && !source.issue && !target.issue
  const rows = useMemo(
    () =>
      source.data && target.data ? compare(source.data, target.data) : null,
    [source.data, target.data]
  )
  return (
    <fieldset disabled={!ready} className="grid min-w-0 grid-cols-1 gap-4">
      <div className={bar}>
        {blank ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              source.edit(example.source)
              target.edit(example.target)
            }}
          >
            {m.example}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              source.edit("")
              target.edit("")
              document.getElementById(id + "source")?.focus()
            }}
          >
            {m.clear}
          </Button>
        )}
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {(["source", "target"] as const).map((key) => {
          const { text, edit, open, issue } = key === "source" ? source : target
          const name = id + key
          const invalid = !!issue && issue !== "reading"
          return (
            <section key={key} aria-label={m[key]} className={panel}>
              <div className={bar + " justify-between"}>
                <label className="font-medium" htmlFor={name}>
                  {m[key]}
                </label>
                <ToolOpenTextFile
                  label={m.openFile}
                  accept=".json,application/json"
                  onFile={open}
                  size="sm"
                />
              </div>
              <Textarea
                id={name}
                dir="ltr"
                spellCheck={false}
                autoCapitalize="off"
                aria-invalid={invalid}
                aria-describedby={issue ? name + "issue" : undefined}
                value={text}
                onChange={(e) => edit(e.target.value)}
                className="field-sizing-fixed h-40 font-mono text-base md:h-64 md:text-sm"
                placeholder={example[key]}
              />
              {issue && (
                <p
                  role="status"
                  id={name + "issue"}
                  className={
                    invalid
                      ? "text-sm text-destructive"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {m[issue]}
                </p>
              )}
            </section>
          )
        })}
      </div>
      {rows === undefined ? (
        <p role="alert" className="text-sm text-destructive">
          {m.overflow}
        </p>
      ) : (
        rows &&
        (rows.length ? (
          <Report key={revision} messages={m} rows={rows} />
        ) : (
          <p role="status">{m.clean}</p>
        ))
      )}
    </fieldset>
  )
}
