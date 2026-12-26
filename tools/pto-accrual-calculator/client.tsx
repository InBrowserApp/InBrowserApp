import { useEffect, useId, useState } from "react"
import {
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { periods, projection, type Plan } from "./core/accrual"
import type english from "./messages/en.json"
export type Messages = typeof english

const initial: Plan = {
  balance: "24",
  rate: "4",
  period: "fortnight",
  next: "",
  target: "",
  day: "8",
  leave: "40",
}
function example() {
  const today = parseISODateInput(toLocalISODate(new Date()))!
  return {
    ...initial,
    next: toISODate(shiftCalendarDays(today, 7)!),
    target: toISODate(shiftCalendarDays(today, 63)!),
  }
}
export default function PtoAccrualCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [plan, setPlan] = useState<Plan>()
  useEffect(() => setPlan(example()), [])
  const input = plan ?? initial
  const { errors, result } = projection(input, lang)
  const date = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
    timeZone: "UTC",
    calendar: "gregory",
  })
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const hours = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
    style: "unit",
    unit: "hour",
    unitDisplay: "short",
  })
  function field(key: Exclude<keyof Plan, "period">) {
    const error = plan && errors[key]
    const calendar = key === "next" || key === "target"
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <Input
          id={id + key}
          type={calendar ? "date" : "text"}
          min={calendar ? MIN_ISO_DATE : undefined}
          max={calendar ? MAX_ISO_DATE : undefined}
          inputMode={
            calendar ? undefined : key === "balance" ? "text" : "decimal"
          }
          autoComplete="off"
          dir="ltr"
          className="h-11 w-full min-w-0 self-end tabular-nums dark:scheme-dark"
          value={input[key]}
          onChange={(e) => setPlan({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p id={id + key + "error"} className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function row(label: string, value: string) {
    return (
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-semibold tabular-nums">
          <bdi>{value}</bdi>
        </dd>
      </div>
    )
  }
  return (
    <div
      data-tool="pto-accrual-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <fieldset
        disabled={!plan}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.plan}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => setPlan(example())}
          >
            <RotateCcw aria-hidden="true" />
            {m.example}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("balance")}
          {field("rate")}
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.period}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
            value={input.period}
            onChange={(e) =>
              setPlan({ ...input, period: e.target.value as Plan["period"] })
            }
          >
            {periods.map((p) => (
              <option key={p} value={p}>
                {m[p]}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
          {field("next")}
          {field("target")}
        </div>
        <p className="text-sm text-muted-foreground">{m.inclusive}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("day")}
          {field("leave")}
        </div>
      </fieldset>
      <section
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
        role="status"
      >
        {result ? (
          <>
            <div className="grid gap-1 rounded-lg bg-muted/50 p-4">
              <h2 className="text-sm font-medium">{m.available}</h2>
              <strong className="text-3xl tracking-tight tabular-nums">
                <bdi>{hours.format(result.available)}</bdi>
              </strong>
              <span className="text-sm text-muted-foreground">
                {m.target} · <bdi>{date.format(new Date(input.target))}</bdi>
              </span>
            </div>
            <dl className="divide-y">
              {row(
                m.days,
                new Intl.NumberFormat(lang, {
                  maximumFractionDigits: 6,
                }).format(result.days)
              )}
              {row(m.count, number.format(result.count))}
              {row(m.earned, number.format(result.earned))}
              {result.last && row(m.last, date.format(result.last))}
              {row(
                result.remaining < 0 ? m.short : m.remaining,
                number.format(Math.abs(result.remaining))
              )}
              {result.enough && row(m.enough, date.format(result.enough))}
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        <p className="text-sm text-muted-foreground">{m.fixed}</p>
      </section>
    </div>
  )
}
