import { useEffect, useId, useState } from "react"
import { toLocalISODate } from "@workspace/calendar-date"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, RotateCcw } from "@workspace/ui/icons"
import { calculate, example, initial, intervals } from "./core/timeline"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const pair =
  "grid min-w-0 grid-cols-1 gap-4 min-[390px]:grid-cols-2 min-[390px]:gap-x-3 min-[390px]:gap-y-1.5 min-[390px]:[&>div]:row-span-3 min-[390px]:[&>div]:grid-rows-subgrid"
const hint = "text-sm text-muted-foreground"
const today = () => ({ ...initial, date: toLocalISODate(new Date()) })
export default function TimeToSaveCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setInput(today())
    setReady(true)
  }, [])
  function update(patch: Partial<typeof initial>) {
    setInput({ ...input, ...patch })
  }
  const { errors, plan, warning } = calculate(input, lang)
  const number = new Intl.NumberFormat(lang).format
  const { unit, step } = intervals[input.frequency]
  const duration = new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    unitDisplay: "long",
  }).format
  const date = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    dateStyle: "medium",
  }).format
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format
  const display = (day: string) => date(new Date(day))
  function field(key: "goal" | "start" | "amount" | "rate" | "date") {
    const isDate = key === "date"
    const error = ready && errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          id={id + key}
          type={isDate ? "date" : "text"}
          inputMode={isDate ? undefined : "decimal"}
          className="h-11 w-full min-w-0 md:text-base dark:scheme-dark"
          placeholder={key === "start" || key === "rate" ? "0" : undefined}
          value={input[key]}
          onChange={(e) => update({ [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "-error" : undefined}
        />
        {error && (
          <p
            id={id + key + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className={pair}>
          {field("goal")}
          {field("start")}
        </div>
        {field("amount")}
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.frequency}
          <select
            value={input.frequency}
            onChange={(e) =>
              update({ frequency: e.target.value as keyof typeof intervals })
            }
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          >
            {(Object.keys(intervals) as (keyof typeof intervals)[]).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <div className={pair}>
          {field("date")}
          {field("rate")}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => update(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => update(today())}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </fieldset>
      {(!ready || !Object.keys(errors).length) && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 tabular-nums sm:p-5">
          <h2 className="font-medium">{m.target}</h2>
          <div role="status" className="grid gap-2">
            {!plan ? (
              <p className={hint}>{m[warning ?? "prompt"]}</p>
            ) : (
              <>
                <time
                  dateTime={plan.date}
                  className="text-3xl font-semibold tracking-tight"
                >
                  {display(plan.date)}
                </time>
                {!plan.periods ? (
                  <p>{m.reached}</p>
                ) : (
                  <p className="text-lg font-medium">
                    {duration(plan.periods * step)}
                  </p>
                )}
              </>
            )}
          </div>
          {plan && plan.periods > 0 && (
            <>
              <dl className="grid grid-cols-1 gap-3">
                {(
                  [
                    "periods",
                    "gap",
                    "total",
                    "interest",
                    "last",
                    "balance",
                  ] as const
                ).map((key) => {
                  if (key === "periods" && step === 1) return null
                  if (key === "gap" && !plan.interest) return null
                  return (
                    <div
                      key={key}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b pb-3"
                    >
                      <dt className={hint}>{m[key]}</dt>
                      <dd className="font-semibold">
                        {key === "periods"
                          ? number(plan.periods)
                          : money(Number(plan[key]) / 100)}
                      </dd>
                    </div>
                  )
                })}
              </dl>
              {plan.total > 0n && <p className={hint}>{m.note}</p>}
            </>
          )}
        </section>
      )}
    </div>
  )
}
