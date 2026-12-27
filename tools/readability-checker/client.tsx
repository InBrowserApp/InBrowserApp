import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { analyze } from "./core/readability"
import type english from "./messages/en.json"

export type Messages = typeof english
const sample = `We are moving the library to a new home next month. The new building is across the street from the park. It has more space for books and a quiet room for study.

If you have books at home that are due back during the move, you can keep them until we open the new building on Monday. We will not charge late fees.

Your library card will still work at the new site. Bring it with you when you visit us for the first time. Ask at the front desk for a map or join a free tour of the building.`
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function ReadabilityChecker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const oversized = text.length > 50000
  const hasText = !oversized && text.trim().length > 0
  const data = useMemo(() => (hasText ? analyze(text) : null), [hasText, text])
  if (ready && typeof Intl.Segmenter !== "function")
    return <p role="alert">{m.unsupported}</p>
  const error = oversized ? m.limit : hasText && !data ? m.invalid : ""
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
    .format
  const rows = data
    ? [
        [m.ease, number(data.ease)],
        [m.grade, number(data.grade)],
        [m.words, number(data.words)],
        [m.sentences, number(data.sentences)],
        [m.syllables, number(data.syllables)],
      ]
    : []
  const summary = rows.map(([name, value]) => name + " — " + value).join("\n")
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className={panel}>
        <div className={header}>
          <label htmlFor={id} className="font-semibold">
            {m.input}
          </label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => {
              setText(text ? "" : sample)
              editor.current?.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={editor}
          spellCheck={false}
          lang={text ? "en" : lang}
          dir={text ? "ltr" : undefined}
          className="field-sizing-fixed h-60 resize-y text-base leading-relaxed lg:h-80"
          placeholder={m.placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + "-error"}
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
      <div className={panel}>
        <div className={header}>
          <h2 className="font-semibold">{m.results}</h2>
          <ToolCopyButton
            key={summary}
            value={summary}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite">
          {data ? (
            <dl className="divide-y">
              {rows.map(([name, value], i) => (
                <div
                  key={name}
                  className="flex flex-wrap items-baseline justify-between gap-x-2 py-2 text-sm"
                >
                  <dt>{name}</dt>
                  <dd
                    className={
                      i < 2
                        ? "text-xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !error && <p className="text-sm">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.guide}</p>
        {data && data.words < 100 && (
          <p className="text-sm text-muted-foreground">{m.short}</p>
        )}
        {data && data.long.length > 0 && (
          <div className="grid gap-2 border-t pt-3">
            <h2 className="font-semibold">{m.review}</h2>
            <p className="text-sm text-muted-foreground">{m.jump}</p>
            {data.long.map((line) => (
              <button
                key={line.start}
                type="button"
                className="rounded-lg border p-3 text-start text-sm hover:bg-muted focus-visible:ring-2"
                onClick={() => {
                  const input = editor.current!
                  // Focus a collapsed caret first so the browser scrolls to this sentence.
                  input.setSelectionRange(line.start, line.start)
                  input.focus()
                  input.setSelectionRange(
                    line.start,
                    line.start + line.text.length
                  )
                }}
              >
                <span className="font-medium">
                  {m.words} · {number(line.count)}
                </span>
                <span
                  lang="en"
                  dir="ltr"
                  className="mt-1 line-clamp-2 text-left"
                >
                  {line.text.replace(/^(.{160}).+/su, "$1…")}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </fieldset>
  )
}
