import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Rule } from "./core/payoff"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { balance: "3000", rate: "18", percent: "3", floor: "25" }
const blank = { balance: "", rate: "", percent: "", floor: "" }
const rows = ["months", "interest", "total"] as const
const strategies = ["minimum", "fixed"] as const
const initial = ["first", "firstInterest"] as const
const metrics = ["saved", "sooner"] as const

export default function CreditCardMinimumPaymentCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [rule, setRule] = useState<Rule>("statement")
  const empty = fields.every((k) => !input[k])
  const { errors, result } = calculate(input, rule, lang)

  const plans = strategies.filter(
    (k) =>
      k === "minimum" ||
      typeof result?.fixed !== "string" ||
      result.fixed !== result.minimum
  )
  const savings = result?.savings
  const copyText = result
    ? [
        ...initial.map((k) => m[k] + " — " + result[k]),
        ...plans.map((k) => {
          const plan = result[k]
          return [
            m[k],
            ...(typeof plan === "string"
              ? [m[plan]]
              : rows.map((row) => m[row] + " — " + plan[row])),
          ].join("\n")
        }),
        ...(savings ? metrics.map((k) => m[k] + " — " + savings[k]) : []),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.card}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              if (empty) setRule("statement")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Input
                ref={k === "balance" ? first : undefined}
                id={id + k}
                dir="ltr"
                value={input[k]}
                autoComplete="off"
                inputMode="decimal"
                className="h-11 tabular-nums md:text-base"
                onChange={(e) =>
                  setInput({ ...input, [k]: e.currentTarget.value })
                }
                aria-invalid={!!error}
                aria-describedby={error ? id + k + "error" : undefined}
              />
              {error && (
                <p
                  id={id + k + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <fieldset className="grid gap-1">
          <legend className="text-sm font-medium">{m.rule}</legend>
          {(["statement", "plus"] as const).map((k) => (
            <label
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"
              key={k}
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary dark:[color-scheme:dark]"
                name={id}
                checked={rule === k}
                onChange={() => setRule(k)}
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copyText}
            value={copyText}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {!result ? (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          ) : (
            <>
              <dl className="flex flex-wrap gap-3 rounded-lg bg-muted p-4">
                {initial.map((k) => (
                  <div
                    key={k}
                    className="flex grow flex-col justify-between gap-1"
                  >
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                      <bdi dir="ltr">{result[k]}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {plans.map((k) => {
                const plan = result[k]
                return (
                  <div
                    key={k}
                    className="grid gap-2 border-b pb-4 last:border-0 last:pb-0"
                  >
                    <h3 className="font-medium">{m[k]}</h3>
                    {typeof plan === "string" ? (
                      <p className="text-sm text-destructive" role="alert">
                        {m[plan]}
                      </p>
                    ) : (
                      <dl className="grid gap-1 text-sm">
                        {rows.map((row) => (
                          <div
                            key={row}
                            className="flex flex-wrap justify-between gap-x-2"
                          >
                            <dt className="text-muted-foreground">{m[row]}</dt>
                            <dd className="font-medium tabular-nums">
                              <bdi dir="ltr">{plan[row]}</bdi>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                )
              })}
              {savings && (
                <dl className="grid gap-2">
                  {metrics.map((k) => (
                    <div
                      key={k}
                      className="flex flex-wrap justify-between gap-x-2 font-semibold"
                    >
                      <dt>{m[k]}</dt>
                      <dd className="tabular-nums">
                        <bdi dir="ltr">{savings[k]}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
