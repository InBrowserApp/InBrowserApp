import { useEffect, useState, useMemo, useId } from "react"
import { createPortal } from "react-dom"
import { names } from "@workspace/calendar-date/month"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { yearlyCalendar } from "./core/year"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const labelClass = "grid min-w-0 content-end gap-2 text-sm font-medium"
const currentYear = () => String(new Date().getFullYear())
export default function PrintableYearlyCalendar({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState<string | null>(null)
  useEffect(() => setInput(currentYear()), [])
  const [month, setMonth] = useState(0)
  const [first, setFirst] = useState(1)
  const [paper, setPaper] = useState("A4")
  const { months, weekdays } = useMemo(() => names(lang), [lang])
  const grid = yearlyCalendar(input ?? "", month, first, lang)
  const invalid = input !== null && !grid
  const days = weekdays.slice(first).concat(weekdays.slice(0, first))
  const sheet = grid && (
    <div className="yearly-sheet">
      {grid.months.map(({ title, weeks }) => (
        <table key={title}>
          <caption>{title}</caption>
          <thead>
            <tr>
              {days.map((day) => (
                <th
                  scope="col"
                  key={day.full}
                  aria-label={day.full}
                  title={day.full}
                >
                  {day.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, i) => (
              <tr key={i}>
                {week.map((day, j) => (
                  <td key={j}>{day}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  )
  return (
    <fieldset
      disabled={input === null}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <label className={labelClass}>
          {m.year}
          <Input
            dir="ltr"
            autoComplete="off"
            inputMode="numeric"
            className="h-11 font-normal md:text-base"
            value={input ?? ""}
            aria-invalid={invalid}
            aria-describedby={invalid ? id : undefined}
            onChange={(e) => setInput(e.currentTarget.value)}
          />
        </label>
        <label className={labelClass}>
          {m.month}
          <select
            className={selectClass}
            value={month}
            onChange={(e) => setMonth(Number(e.currentTarget.value))}
          >
            {months.map((name, i) => (
              <option key={i} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          {m.start}
          <select
            className={selectClass}
            value={first}
            onChange={(e) => setFirst(Number(e.currentTarget.value))}
          >
            {[1, 0, 6].map((i) => (
              <option key={i} value={i}>
                {weekdays[i]!.full}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          {m.paper}
          <select
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.currentTarget.value)}
          >
            <option>A4</option>
            <option value="Letter">US Letter</option>
          </select>
        </label>
      </div>
      {invalid && (
        <p id={id} role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex max-w-full min-w-0 items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            aria-label={m.previous}
            disabled={!grid || grid.year === 1}
            onClick={() => setInput(String(grid!.year - 1))}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <Button
            variant="outline"
            className="h-auto min-h-10 min-w-0 whitespace-normal"
            onClick={() => {
              setInput(currentYear())
              setMonth(0)
            }}
          >
            {m.today}
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label={m.next}
            disabled={!grid || grid.year === 9998}
            onClick={() => setInput(String(grid!.year + 1))}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
        <Button
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!grid}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {sheet}
      {sheet &&
        createPortal(
          <div className="yearly-print" data-size={paper}>
            {sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
