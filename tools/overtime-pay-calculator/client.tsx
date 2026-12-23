import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Entries } from "./core/pay"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = [
  "regular",
  "regularPay",
  "overtime",
  "overtimeRate",
  "overtimePay",
  "premium",
] as const
const cleared: Entries = { rate: "", hours: "", threshold: "", multiplier: "" }

export default function OvertimePayCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const number = (n: number) => n.toLocaleString(lang)
  const example = {
    rate: "20",
    hours: "45:30",
    threshold: "40",
    multiplier: number(1.5),
  }
  const [input, setInput] = useState(example)
  const blank = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        ...fields.map((k) => line(m[k], input[k])),
        line(m.gross, result.gross),
        ...rows.map((k) => line(m[k], result[k])),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(blank ? example : cleared)
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <div className="flex min-w-0 flex-wrap gap-2">
                <Input
                  ref={k === "rate" ? first : undefined}
                  id={id + k}
                  dir="ltr"
                  inputMode={
                    k === "hours" || k === "threshold" ? "text" : "decimal"
                  }
                  autoComplete="off"
                  className="h-11 min-w-20 flex-1 tabular-nums md:text-base"
                  value={input[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "error" : undefined}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
                {k === "multiplier" &&
                  [1.5, 2].map((n) => (
                    <Button
                      key={n}
                      dir="ltr"
                      className="min-h-11 px-3"
                      variant="outline"
                      onClick={() =>
                        setInput({ ...input, multiplier: number(n) })
                      }
                    >
                      {number(n)}×
                    </Button>
                  ))}
              </div>
              {error && (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.gross}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite">
          {result ? (
            <>
              <p className="mb-2 rounded-lg bg-muted p-4 text-2xl font-semibold tabular-nums">
                <bdi dir="ltr">{result.gross}</bdi>
              </p>
              <dl className="divide-y">
                {rows.map((k) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd dir="ltr" className="font-medium tabular-nums">
                      {result[k]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
