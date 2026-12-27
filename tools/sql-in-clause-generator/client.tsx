import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { clause, defaults, readLines, type Options } from "./core/clause"
import type english from "./messages/en.json"
export type Messages = typeof english

const textExample = "0012\nO'Brien\nACME, West"
const editor =
  "field-sizing-fixed h-44 resize-y font-mono text-base md:h-64 md:text-base"
const bar = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"

export default function SQLInClauseGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState("")
  const [rejected, setRejected] = useState(false)
  const [options, setOptions] = useState(defaults)
  const example = options.kind === "integer" ? "547\n998\n1024" : textExample
  const result = rejected ? { error: "limit" as const } : clause(input, options)
  const error =
    result.error === "limit"
      ? m.limit
      : result.error
        ? m[result.error].replace("{line}", result.line.toLocaleString(lang))
        : null
  const sql = result.sql ?? ""
  return (
    <fieldset
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5"
      disabled={!ready}
    >
      <div className="grid min-w-0 items-end gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-[minmax(8rem,1fr)_minmax(7rem,1fr)_2fr]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.kind}
          <select
            className={select}
            value={options.kind}
            onChange={(e) =>
              setOptions({
                ...options,
                kind: e.target.value as Options["kind"],
              })
            }
          >
            <option value="text">{m.text}</option>
            <option value="integer">{m.integer}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.operator}
          <select
            className={select}
            dir="ltr"
            value={options.operator}
            onChange={(e) =>
              setOptions({
                ...options,
                operator: e.target.value as Options["operator"],
              })
            }
          >
            <option>IN</option>
            <option>NOT IN</option>
          </select>
        </label>
        <div className="flex min-w-0 flex-wrap gap-x-4 sm:col-span-2 lg:col-span-1">
          {(["trim", "unique", "multiline"] as const).map((k) => (
            <label
              key={k}
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                name={k}
                checked={options[k]}
                className="size-4 shrink-0 accent-primary"
                onChange={(e) =>
                  setOptions({ ...options, [k]: e.target.checked })
                }
              />
              {m[k]}
            </label>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-2">
          <div className={bar}>
            <Label htmlFor={id}>{m.input}</Label>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                setInput(input ? "" : example)
                setRejected(false)
                source.current?.focus()
                if (!input) queueMicrotask(() => source.current?.select())
              }}
            >
              {input ? <Eraser /> : <FileText />}
              {input ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            ref={source}
            id={id}
            value={input}
            placeholder={example}
            dir="ltr"
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className={editor}
            onPaste={(e) => {
              const { selectionStart, selectionEnd } = e.currentTarget
              const pasted = e.clipboardData.getData("text/plain")
              const oversized = !readLines(
                input.slice(0, selectionStart) +
                  pasted +
                  input.slice(selectionEnd)
              )
              setRejected(oversized)
              if (oversized) e.preventDefault()
            }}
            onChange={(e) => {
              setRejected(false)
              setInput(e.target.value)
            }}
            aria-invalid={!!error}
            aria-describedby={id + "help"}
          />
          {error ? (
            <p
              id={id + "help"}
              role="alert"
              className="text-sm text-destructive"
            >
              {error}
            </p>
          ) : (
            <p id={id + "help"} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          )}
        </div>
        <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-2">
          <div className={bar}>
            <Label htmlFor={id + "sql"}>{m.result}</Label>
            <span role="status" className="text-sm text-muted-foreground">
              {m.count} · {(result.count ?? 0).toLocaleString(lang)}
            </span>
            <ToolCopyButton
              key={sql}
              className={action}
              variant="default"
              value={sql}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "sql"}
            dir="ltr"
            value={sql}
            readOnly
            spellCheck={false}
            className={editor + " bg-muted/40"}
          />
          <p className="text-sm text-muted-foreground">{m.dialect}</p>
        </div>
      </div>
    </fieldset>
  )
}
