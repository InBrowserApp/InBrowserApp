import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields } from "./core/payoff"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { balance: "10000", rate: "6", payment: "300", extra: "100" }
const blank = { balance: "", rate: "", payment: "", extra: "" }
const rows = ["monthly", "months", "final", "interest", "total"] as const
const metrics = ["saved", "sooner"] as const

export default function LoanPayoffCalculator({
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
  const empty = fields.every((k) => !input[k])
  const { errors, result } = calculate(input, lang)
  const plans = (["regular", "faster"] as const).flatMap((k) => {
    const plan = result?.[k]
    return plan ? [{ k, plan }] : []
  })
  const savings = result?.savings
  const copy = plans.map(({ k, plan }) =>
    [m[k], ...rows.map((row) => m[row] + " — " + plan[row])].join("\n")
  )
  if (savings)
    copy.push(metrics.map((k) => m[k] + " — " + savings[k]).join("\n"))
  const copyText = copy.join("\n\n")
  const distinctProblem =
    result?.extraProblem !== result?.problem ? result?.extraProblem : null
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.loan}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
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
                placeholder={k === "extra" ? "0" : undefined}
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
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copyText}
            value={copyText}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {savings && (
            <dl className="flex flex-wrap gap-3 rounded-lg bg-muted p-3 sm:p-4">
              {metrics.map((k) => (
                <div
                  key={k}
                  className="flex grow basis-auto flex-col justify-between gap-1"
                >
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd className="text-xl font-semibold whitespace-nowrap tabular-nums sm:text-2xl">
                    <bdi dir="ltr">{savings[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {result?.problem && (
            <p role="alert" className="text-sm text-destructive">
              {(result.faster || distinctProblem) && (
                <strong>{m.regular} — </strong>
              )}
              {m[result.problem].replace("{amount}", result.firstInterest)}
            </p>
          )}
          {result && distinctProblem && (
            <p role="alert" className="text-sm text-destructive">
              <strong>{m.faster} — </strong>
              {m[distinctProblem].replace("{amount}", result.firstInterest)}
            </p>
          )}
          {!result && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
          {plans.length > 0 && (
            <div className="min-w-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <td />
                    {plans.map(({ k }) => (
                      <th
                        className="min-w-20 ps-2 pb-3 text-end align-bottom font-medium hyphens-auto"
                        scope="col"
                        key={k}
                      >
                        {m[k]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row} className="border-b last:border-0">
                      <th
                        scope="row"
                        className="min-w-20 py-3 text-start font-normal hyphens-auto text-muted-foreground"
                      >
                        {m[row]}
                      </th>
                      {plans.map(({ k, plan }) => (
                        <td
                          key={k}
                          className="py-3 ps-2 text-end font-medium whitespace-nowrap tabular-nums"
                        >
                          <bdi dir="ltr">{plan[row]}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {result?.regular && !result.faster && (
            <p className="text-sm text-muted-foreground">{m.addExtra}</p>
          )}
        </div>
      </section>
    </div>
  )
}
