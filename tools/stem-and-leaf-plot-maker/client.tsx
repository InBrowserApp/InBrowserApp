import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { decimalComma, example, makePlot, parseSample } from "./core/plot"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function StemAndLeafPlotMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState({ a: example, b: "" })
  const [split, setSplit] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const a = parseSample(text.a, lang)
  const b = parseSample(text.b, lang)
  const empty = !text.a.trim() && !text.b.trim()
  const plot =
    a.kind === "valid" && a.values.length && b.kind === "valid"
      ? makePlot(a.values, b.values, split)
      : null
  function field(side: "a" | "b", sample: ReturnType<typeof parseSample>) {
    const error =
      sample.kind === "invalid"
        ? m.invalid.replace("{position}", String(sample.position))
        : sample.kind === "limit"
          ? m.limit
          : null
    const input = id + side
    const missing = side === "a" && a.kind === "valid" && !a.values.length
    return (
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={input}>{m[side]}</Label>
          {side === "a" ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                flushSync(() => {
                  setText({ a: empty ? example : "", b: "" })
                  if (empty) setSplit(false)
                })
                source.current!.focus()
                if (empty) source.current!.select()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          ) : (
            <span className="text-sm text-muted-foreground">{m.optional}</span>
          )}
        </div>
        <Textarea
          id={input}
          ref={side === "a" ? source : undefined}
          dir="ltr"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={
            id + "hint" + (error || missing ? " " + input + "note" : "")
          }
          className="max-h-64 min-h-20 font-mono md:text-base"
          value={text[side]}
          onChange={(event) =>
            setText({ ...text, [side]: event.currentTarget.value })
          }
        />
        {error ? (
          <p
            id={input + "note"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        ) : (
          missing && (
            <p id={input + "note"} role="status" className="text-sm">
              {m.empty}
            </p>
          )
        )}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        {field("a", a)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint} {decimalComma(lang) ? m.comma : m.period}
        </p>
        {field("b", b)}
        <Label className="min-h-11 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={split}
            onChange={(event) => setSplit(event.currentTarget.checked)}
          />
          {m.split}
        </Label>
      </div>
      {plot && (
        <Results
          resultKey={JSON.stringify([text, split])}
          plot={plot}
          lang={lang}
          m={m}
        />
      )}
    </fieldset>
  )
}
