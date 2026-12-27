import { useEffect, useId, useMemo, useState } from "react"
import { toLocalISODate } from "@workspace/calendar-date"
import { names } from "@workspace/calendar-date/month"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { compare, monthDays, readSalary } from "./core/pay"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const label = "grid min-w-0 gap-2 text-sm font-medium"
const pair = "grid min-w-0 items-end gap-3 sm:grid-cols-2"
const cell =
  "min-w-0 min-h-10 rounded-md border text-sm tabular-nums focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40 enabled:cursor-pointer"
const toggle = (list: number[], n: number) =>
  list.includes(n) ? list.filter((x) => x !== n) : [...list, n]

export default function ProratedSalaryCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [salary, setSalary] = useState("3300")
  const [month, setMonth] = useState<string | null>(null)
  useEffect(() => setMonth(toLocalISODate(new Date()).slice(0, 7)), [])
  const [first, setFirst] = useState(16)
  const [last, setLast] = useState<number | null>(null)
  const [schedule, setSchedule] = useState([0, 1, 2, 3, 4])
  const [unpaid, setUnpaid] = useState<number[]>([])
  const id = useId()
  const days = monthDays(month ?? "")
  const end = last ?? days.length
  const { weekdays } = useMemo(() => names(lang), [lang])
  const weekday = (i: number) => weekdays[(i + 1) % 7]!
  const cents = readSalary(salary, lang)
  const money = (n: number) =>
    n.toLocaleString(lang, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  const num = (n: number) => n.toLocaleString(lang)
  const result = compare(days, cents ?? 0, first, end, schedule, unpaid)
  const errors = {
    salary: Number.isNaN(cents),
    month: month !== null && !days.length,
    order: !!days.length && first > end,
  }
  const range = result
    ? new Intl.DateTimeFormat(lang, {
        dateStyle: "medium",
        calendar: "gregory",
        timeZone: "UTC",
      }).formatRange(days[first - 1]!.date, days[end - 1]!.date)
    : ""
  const rows = result
    ? (["work", "calendar"] as const).map((key) => ({
        key,
        count: num(result[key].paid) + " / " + num(result[key].total),
        pay: money(result[key].pay),
      }))
    : []
  const copy = [
    range,
    m.salary + " · " + money((cents ?? 0) / 100),
    m.days,
    ...rows.map((r) => {
      const count =
        lang === "ar" || lang === "he" ? "\u2066" + r.count + "\u2069" : r.count
      return m[r.key] + " · " + count + " · " + r.pay
    }),
  ].join("\n")
  function resetDates() {
    setFirst(1)
    setLast(null)
    setUnpaid([])
  }
  function endpoint(key: "first" | "last") {
    return (
      <label className={label}>
        {m[key]}
        <select
          name={key}
          className="h-11 w-full rounded-md border bg-background px-2 text-base dark:scheme-dark"
          value={key === "first" ? first : end}
          aria-invalid={errors.order}
          aria-describedby={errors.order ? id + "order" : undefined}
          onChange={(e) => {
            const n = Number(e.target.value)
            if (key === "first") setFirst(n)
            else setLast(n)
          }}
        >
          {days.map(({ day }) => (
            <option key={day} value={day}>
              {num(day)}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <fieldset className={panel} disabled={month === null}>
        <div className={pair}>
          <label className={label}>
            {m.salary}
            <Input
              name="salary"
              required
              dir="ltr"
              inputMode="decimal"
              className="h-11 min-w-0 md:text-base"
              autoComplete="off"
              value={salary}
              aria-invalid={errors.salary}
              aria-describedby={errors.salary ? id + "salary" : undefined}
              onChange={(e) =>
                setSalary(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
              }
            />
          </label>
          <label className={label}>
            {m.month}
            <Input
              name="month"
              required
              type="month"
              min="0001-01"
              max="9999-12"
              className="h-11 min-w-0 md:text-base dark:scheme-dark"
              placeholder="YYYY-MM"
              value={month ?? ""}
              aria-invalid={errors.month}
              aria-describedby={errors.month ? id + "month" : undefined}
              onChange={(e) => {
                setMonth(e.target.value)
                resetDates()
              }}
            />
          </label>
        </div>
        {errors.salary && (
          <p
            className="text-sm text-destructive"
            id={id + "salary"}
            role="alert"
          >
            {m.invalid}
          </p>
        )}
        {errors.month && (
          <p
            className="text-sm text-destructive"
            id={id + "month"}
            role="alert"
          >
            {m.invalidMonth}
          </p>
        )}
        {days.length > 0 && (
          <>
            <div className={pair}>
              {endpoint("first")}
              {endpoint("last")}
            </div>
            {errors.order && (
              <p
                className="text-sm text-destructive"
                id={id + "order"}
                role="alert"
              >
                {m.order}
              </p>
            )}
            <div className={bar}>
              <span className="font-medium">{m.schedule}</span>
              <Button
                variant="ghost"
                className="h-auto min-h-10 whitespace-normal"
                onClick={resetDates}
              >
                <RotateCcw />
                {m.reset}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
            <div
              className="grid grid-cols-7 gap-1"
              role="group"
              aria-label={m.schedule}
            >
              {weekdays.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  className={
                    cell +
                    " font-medium aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  }
                  aria-label={weekday(i).full}
                  title={weekday(i).full}
                  aria-pressed={schedule.includes(i)}
                  onClick={() => setSchedule(toggle(schedule, i))}
                >
                  {weekday(i).short}
                </button>
              ))}
            </div>
            {!schedule.length && (
              <p className="text-sm text-destructive" role="alert">
                {m.missing}
              </p>
            )}
            <div
              className="grid grid-cols-7 gap-1"
              role="group"
              aria-label={m.leave}
            >
              {days.map(({ day, weekday: w }) => (
                <button
                  type="button"
                  key={day}
                  style={day === 1 ? { gridColumnStart: w + 1 } : undefined}
                  className={
                    cell +
                    " aria-pressed:border-destructive aria-pressed:bg-destructive/10 aria-pressed:line-through " +
                    (schedule.includes(w)
                      ? "bg-muted"
                      : "text-muted-foreground")
                  }
                  disabled={day < first || day > end}
                  aria-pressed={unpaid.includes(day)}
                  aria-label={
                    m.leave + " · " + weekday(w).full + " " + num(day)
                  }
                  onClick={() => setUnpaid(toggle(unpaid, day))}
                >
                  {num(day)}
                </button>
              ))}
            </div>
          </>
        )}
      </fieldset>
      <section className={panel} hidden={!result && cents !== null}>
        <div className={bar}>
          <h2 className="font-medium">{m.result}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          {result ? (
            <>
              <p>{range}</p>
              <p className="text-sm text-muted-foreground">{m.days}</p>
              {rows.map((r) => (
                <div key={r.key} className="grid gap-2 border-t pt-3">
                  <div className={bar}>
                    <span className="font-medium">{m[r.key]}</span>
                    <bdi dir="ltr">{r.count}</bdi>
                  </div>
                  <strong className="text-2xl font-semibold">{r.pay}</strong>
                </div>
              ))}
              <p className="text-sm text-muted-foreground">{m.note}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
