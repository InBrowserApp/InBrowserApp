import { useId, useState, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowDown, BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  calculate,
  income,
  expenses,
  fields,
  frequencies,
  type Field,
  type Entry,
  type Period,
} from "./core/budget"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function MonthlyBudgetCalculator({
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
  const [input, setInput] = useState(blank)
  const empty = fields.every((key) => !input[key].amount.trim())
  const { errors, result } = calculate(input, lang)
  const rows = result
    ? [
        ...result.items,
        ...(["income", "expenses", "savings"] as const).map((key) => ({
          key,
          value: result[key],
        })),
      ]
    : []
  const copy = result
    ? [
        m.summary,
        ...rows.map(({ key, value }) => m[key] + " — " + value),
        m[result.status] + " — " + result.balance,
      ].join("\n")
    : ""

  function field(key: Field) {
    const entry = input[key]
    const invalid = errors.has(key)
    function change(patch: Partial<Entry>) {
      setInput({ ...input, [key]: { ...entry, ...patch } })
    }
    return (
      <div
        key={key}
        className="grid min-w-0 items-center gap-x-2 gap-y-1.5 @[450px]:grid-cols-[1fr_2.3fr]"
      >
        <Label htmlFor={id + key} className="leading-snug hyphens-auto">
          {m[key]}
        </Label>
        <div className="flex min-w-0 flex-wrap gap-2">
          <Input
            id={id + key}
            required={key === "pay"}
            ref={key === "pay" ? first : undefined}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 flex-[2_1_6rem] tabular-nums md:text-base"
            placeholder={key === "pay" ? "1500" : "0"}
            value={entry.amount}
            aria-invalid={invalid}
            aria-describedby={invalid ? id + key + "error" : undefined}
            onChange={(e) => change({ amount: e.currentTarget.value })}
          />
          <select
            aria-label={m.frequency.replace("{item}", m[key])}
            value={entry.period}
            className="h-11 max-w-full min-w-0 grow rounded-md border border-input bg-background px-2 text-sm"
            onChange={(e) =>
              change({ period: e.currentTarget.value as Period })
            }
          >
            {frequencies.map((period) => (
              <option key={period} value={period}>
                {m[period]}
              </option>
            ))}
          </select>
        </div>
        {invalid && (
          <p
            role="alert"
            id={id + key + "error"}
            className="col-span-full text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <fieldset
        disabled={!ready}
        className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.income}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="min-h-10"
            onClick={() => {
              setInput(empty ? example : blank())
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {m.tip}{" "}
          {!input.pay.amount.trim() && (
            <span className="md:hidden">{m.empty} </span>
          )}
          <a
            className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 md:hidden"
            href={"#" + id + "summary"}
          >
            {m.summary}
            <ArrowDown className="size-4" />
          </a>
        </p>
        {income.map(field)}
        <h2 className="border-t pt-4 font-medium">{m.expenses}</h2>
        {expenses.map(field)}
        <div className="border-t pt-4">{field("savings")}</div>
      </fieldset>
      <section
        id={id + "summary"}
        tabIndex={-1}
        className="@container grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5 md:sticky md:top-4"
      >
        <h2 className="font-medium">{m.summary}</h2>
        <div aria-live="polite">
          {result ? (
            <div className="grid gap-1 rounded-lg bg-muted p-4 text-center">
              <p
                className={
                  result.status === "shortfall"
                    ? "font-medium text-destructive"
                    : "font-medium"
                }
              >
                {m[result.status]}
              </p>
              <p
                dir="ltr"
                className="text-[min(1.875rem,7.5cqi)] font-semibold tabular-nums"
              >
                {result.balance}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {errors.size ? m.fix : m.empty}
            </p>
          )}
        </div>
        {result && (
          <>
            <dl className="divide-y">
              {rows.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 text-sm"
                >
                  <dt
                    className={
                      key === "income" ||
                      key === "expenses" ||
                      key === "savings"
                        ? "font-semibold"
                        : "text-muted-foreground"
                    }
                  >
                    {m[key]}
                  </dt>
                  <dd dir="ltr" className="font-medium tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-11 w-full min-w-0 whitespace-normal"
            />
          </>
        )}
      </section>
    </div>
  )
}
