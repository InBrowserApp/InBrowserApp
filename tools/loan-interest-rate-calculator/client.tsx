import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, formatResults } from "./core/rate"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { amount: "8000", payment: "200", months: "48" }
const blank = { amount: "", payment: "", months: "" }
const rows = ["monthly", "effective", "interest", "total"] as const
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"

export default function LoanInterestRateCalculator({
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
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result, shortfall } = calculate(input, lang)
  const values = result && formatResults(result, lang)
  const summary = values
    ? [
        ...fields.map((k) => m[k] + " — " + input[k].trim()),
        m.nominal + " — " + values.nominal,
        ...rows.map((k) => m[k] + " — " + values[k]),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel} aria-labelledby={id}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id} className="font-heading text-lg font-semibold">
            {m.quote}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? (
              <>
                <BookOpen />
                {m.example}
              </>
            ) : (
              <>
                <Eraser />
                {m.clear}
              </>
            )}
          </Button>
        </div>
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div key={key} className="grid gap-1.5">
              <Label className="leading-snug" htmlFor={id + key}>
                {m[key]}
              </Label>
              <Input
                id={id + key}
                ref={key === "amount" ? first : undefined}
                dir="ltr"
                inputMode={key === "months" ? "numeric" : "decimal"}
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                value={input[key]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
                aria-invalid={!!error}
                aria-describedby={error ? id + key + "error" : undefined}
              />
              {error && (
                <p
                  id={id + key + "error"}
                  aria-live="polite"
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
      <section className={panel}>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          <h2 className="font-heading text-lg font-semibold">{m.nominal}</h2>
          {values ? (
            <>
              <p className="text-3xl font-semibold tracking-tight">
                <bdi dir="ltr">{values.nominal}</bdi>
              </p>
              <dl>
                {rows.map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b py-2 text-sm"
                  >
                    <dt>{m[key]}</dt>
                    <dd dir="ltr" className="font-semibold">
                      {values[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p
              className={
                shortfall
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {shortfall ? m.shortfall : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.notice}</p>
        {summary && (
          <ToolCopyButton
            className={button + " justify-self-start"}
            key={summary}
            value={summary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
