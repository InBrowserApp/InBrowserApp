/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Keep the scrollable schedule accessible by keyboard. */
import { useEffect, useId, useState } from "react"
import { toLocalISODate } from "@workspace/calendar-date"
import { writeCsv } from "@workspace/record-csv"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, RotateCcw, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { calculate, example, initial, intervals } from "./core/vesting"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"
const today = () => ({ ...initial, asOf: toLocalISODate(new Date()) })
export default function StockVestingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setInput(today())
    setReady(true)
  }, [])
  function update(patch: Partial<typeof initial>) {
    setInput({ ...input, ...patch })
    setFailed(false)
  }
  const { errors, plan } = calculate(input, lang)
  const number = new Intl.NumberFormat(lang).format
  const date = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    dateStyle: "medium",
  }).format
  const display = (day: string) => date(new Date(day))
  function field(key: "units" | "start" | "term" | "cliff" | "asOf") {
    const isDate = key === "start" || key === "asOf"
    const error = ready && errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          id={id + key}
          type={isDate ? "date" : "text"}
          inputMode={isDate ? undefined : "numeric"}
          className="h-11 w-full min-w-0 md:text-base dark:scheme-dark"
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
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {field("units")}
        {field("start")}
        <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("term")}
          {field("cliff")}
        </div>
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
        {field("asOf")}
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
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-3 sm:p-5">
          <h2 className="font-medium">{m.schedule}</h2>
          {!plan ? (
            <p className={hint}>{m.hint}</p>
          ) : (
            <>
              <div role="status" className="grid min-w-0 gap-3 tabular-nums">
                <div className="flex flex-wrap gap-x-3 gap-y-2">
                  {(["vested", "remaining"] as const).map((k) => (
                    <div key={k} className="min-w-fit flex-1">
                      <p className={hint}>{m[k]}</p>
                      <p className="text-xl font-semibold whitespace-nowrap sm:text-2xl">
                        {number(plan[k])}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary"
                    style={{ width: (plan.vested / plan.units) * 100 + "%" }}
                  />
                </div>
                {plan.next ? (
                  <div>
                    <p className={hint}>{m.next}</p>
                    <p className="font-medium">
                      {display(plan.next.date)} ·{" "}
                      <bdi>+{number(plan.next.amount)}</bdi>
                    </p>
                  </div>
                ) : (
                  <p className="font-medium">{m.complete}</p>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={hint + " min-w-0 flex-1 basis-48"}>{m.note}</p>
                <Button
                  className={action}
                  onClick={() => {
                    setFailed(false)
                    try {
                      const csv = writeCsv(
                        [m.date, m.amount, m.total],
                        plan.rows.map((r) => [r.date, r.amount, r.total])
                      )
                      downloadBlob(
                        new Blob(["\uFEFF", csv], {
                          type: "text/csv;charset=utf-8",
                        }),
                        "vesting-schedule.csv"
                      )
                    } catch {
                      setFailed(true)
                    }
                  }}
                >
                  <Download />
                  {m.csv}
                </Button>
              </div>
              {failed && (
                <p role="alert" className="text-sm text-destructive">
                  {m.failed}
                </p>
              )}
              <div
                tabIndex={0}
                role="region"
                aria-label={m.schedule}
                className="max-h-80 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
              >
                <table className="w-full text-end text-xs tabular-nums sm:text-sm">
                  <thead className="sticky top-0 bg-muted">
                    <tr>
                      {(["date", "amount", "total"] as const).map((k) => (
                        <th
                          key={k}
                          className="px-1 py-2 text-end font-medium first:min-w-16 first:text-start sm:px-2"
                        >
                          {m[k]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {plan.rows.map((r) => (
                      <tr
                        key={r.date}
                        className={
                          r === plan.next ? "bg-muted font-semibold" : undefined
                        }
                      >
                        <td className="px-1 py-2 text-start [overflow-wrap:normal] sm:px-2">
                          {display(r.date)}
                        </td>
                        <td className="px-1 py-2 whitespace-nowrap sm:px-2">
                          {number(r.amount)}
                        </td>
                        <td className="px-1 py-2 whitespace-nowrap sm:px-2">
                          {number(r.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  )
}
