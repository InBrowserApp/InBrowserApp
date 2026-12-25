import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, periods, type Entries } from "./core/bond"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = ["current", "payment", "income", "count", "final"] as const
const cleared: Entries = {
  price: "",
  face: "",
  rate: "",
  years: "",
  frequency: "semiannual",
}
const example: Entries = {
  price: "950",
  face: "1000",
  rate: "5",
  years: "5",
  frequency: "semiannual",
}

export default function BondYieldCalculator({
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
  const [input, setInput] = useState(example)
  const blank = fields.every((k) => k === "frequency" || !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        ...fields.map((k) =>
          line(m[k], k === "frequency" ? m[input.frequency] : input[k])
        ),
        line(m.yield, result.yield),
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
          if (k === "frequency")
            return (
              <div key={k} className="grid min-w-0 gap-1.5">
                <Label htmlFor={id + k}>{m.frequency}</Label>
                <select
                  id={id + k}
                  className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
                  value={input.frequency}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      frequency: e.target.value as Entries["frequency"],
                    })
                  }
                >
                  {(Object.keys(periods) as Entries["frequency"][]).map(
                    (key) => (
                      <option key={key} value={key}>
                        {m[key]}
                      </option>
                    )
                  )}
                </select>
              </div>
            )
          const error = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>

              <Input
                ref={k === "price" ? first : undefined}
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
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
          <h2 className="font-medium">{m.yield}</h2>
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
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <p className="rounded-lg bg-muted p-4 text-2xl font-semibold tabular-nums">
              <span className="sr-only">{m.yield} </span>
              <bdi dir="ltr">{result.yield}</bdi>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        {result && (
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
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
