import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, exceedsLimit, separator } from "./core/hours"
import type english from "./messages/en.json"
export type Messages = typeof english

const area =
  "h-40 resize-none font-mono leading-6 [field-sizing:fixed] lg:h-56 md:text-base"
const bar = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

function syncRows(container: HTMLElement, active: HTMLTextAreaElement) {
  for (const field of container.querySelectorAll("textarea")) {
    if (field !== active) field.scrollTop = active.scrollTop
  }
}

export default function TimeToDecimalConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const columns = useRef<HTMLDivElement>(null)
  const source = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const example = "7:30\n7.25\n2:15:36\n\n27:15\n-0:30".replace(
    ".",
    separator(lang)
  )
  const [input, setInput] = useState(example)
  const [places, setPlaces] = useState(4)
  const [pasteRejected, setPasteRejected] = useState(false)
  const result = pasteRejected
    ? { error: "limit" as const }
    : convert(input, lang, places)
  const error =
    result.error === "invalid"
      ? m.invalid.replace("{line}", result.line.toLocaleString(lang))
      : result.error
        ? m.limit
        : null
  useEffect(() => {
    if (!error && columns.current && source.current)
      syncRows(columns.current, source.current)
  }, [error, input, places])
  const empty = !input.trim()
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5"
    >
      <div className={bar}>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {m.places}
          <select
            value={places}
            onChange={(e) => setPlaces(Number(e.target.value))}
            className="h-10 rounded-md border bg-background px-3 text-base dark:scheme-dark"
          >
            {[2, 4, 6].map((n) => (
              <option key={n} value={n}>
                {n.toLocaleString(lang)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        ref={columns}
        className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        onScrollCapture={(e) => {
          if (!error && e.target instanceof HTMLTextAreaElement)
            syncRows(e.currentTarget, e.target)
        }}
      >
        <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2 sm:col-span-2 lg:col-span-1">
          <div className={bar}>
            <Label htmlFor={id}>{m.input}</Label>
            <Button
              className={action}
              variant="ghost"
              onClick={() => {
                flushSync(() => {
                  setPasteRejected(false)
                  setInput(empty ? example : "")
                })
                source.current?.focus()
                if (empty) source.current?.select()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <div className="grid min-w-0 gap-2">
            <Textarea
              id={id}
              ref={source}
              onFocus={(e) => {
                if (input === example) e.currentTarget.select()
              }}
              dir="ltr"
              className={area}
              spellCheck={false}
              wrap="off"
              value={input}
              placeholder={example}
              onPaste={(e) => {
                // Avoid rendering oversized columns in the browser's native text editor.
                const { selectionStart, selectionEnd } = e.currentTarget
                const pasted = e.clipboardData.getData("text/plain")
                const rejected = exceedsLimit(
                  input.slice(0, selectionStart) +
                    pasted +
                    input.slice(selectionEnd)
                )
                setPasteRejected(rejected)
                if (rejected) e.preventDefault()
              }}
              onChange={(e) => {
                setPasteRejected(false)
                setInput(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
              }}
              aria-invalid={!!error}
              aria-describedby={error ? id + "err" : undefined}
            />
            {error && (
              <p
                className="text-sm text-destructive"
                role="alert"
                id={id + "err"}
              >
                {error}
              </p>
            )}
          </div>
        </div>
        {(["decimal", "time"] as const).map((key) => {
          const value = result[key] ?? ""
          return (
            <div
              className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              key={key}
            >
              <div className={bar}>
                <Label htmlFor={id + key} className="leading-snug">
                  {m[key]}
                </Label>
                <ToolCopyButton
                  key={value}
                  value={value}
                  disabled={empty || !ready}
                  ariaLabel={m.copy + " · " + m[key]}
                  className={action}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                />
              </div>
              <Textarea
                id={id + key}
                dir="ltr"
                className={area + " bg-muted/40"}
                spellCheck={false}
                wrap="off"
                readOnly
                value={value}
              />
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
