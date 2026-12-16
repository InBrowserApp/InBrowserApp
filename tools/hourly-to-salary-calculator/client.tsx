import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"

import { calculate, periods, type Period, type Schedule } from "./core/pay"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { amount: "25", hours: "40", weeks: "52" }

export default function HourlyToSalaryCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [period, setPeriod] = useState<Period>("hourly")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, period, lang)
  const blank = !input.amount.trim()
  const rows = [
    ...periods.map((key) => ({ key, value: result?.pay(key) })),
    { key: "annualHours" as const, value: result?.annualHours },
  ]
  const copy = result
    ? rows.map(({ key, value }) => m[key] + ": " + value).join("\n")
    : ""
  function field(key: keyof Schedule) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          name={key}
          ref={key === "amount" ? first : undefined}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + error : undefined}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
        />
        {error && (
          <p id={id + error} role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "period"}>{m.period}</Label>
          <select
            id={id + "period"}
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
            value={period}
            onChange={(e) => setPeriod(e.currentTarget.value as Period)}
          >
            {periods.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {field("amount")}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("hours")}
          {field("weeks")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          type="button"
          variant="outline"
          className="min-h-10"
          onClick={() => {
            if (blank) setPeriod("hourly")
            setInput(blank ? example : { ...input, amount: "" })
            first.current!.focus()
          }}
        >
          {blank ? <BookOpen /> : <Eraser />}
          {blank ? m.example : m.clear}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.results}</span>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <dl aria-live="polite" className="divide-y">
          {rows.map(({ key, value }) => (
            <div
              key={key}
              className="flex flex-wrap items-baseline justify-between gap-x-2 py-2.5"
            >
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd
                dir="ltr"
                className={
                  key === "annual" || key === "hourly"
                    ? "text-xl font-semibold tabular-nums"
                    : "font-medium tabular-nums"
                }
              >
                {value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
