import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { calendar, names } from "./core/month"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

function today() {
  const now = new Date()
  return { year: String(now.getFullYear()), month: now.getMonth() }
}
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal"
export default function PrintableMonthlyCalendar({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [date, setDate] = useState({ year: "", month: 0 })
  useEffect(() => setDate(today()), [])
  const [start, setStart] = useState(1)
  const [paper, setPaper] = useState("A4")
  const { months, weekdays } = useMemo(() => names(lang), [lang])
  const digits = date.year
    .trim()
    .replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) =>
      String(
        "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙".indexOf(
          d
        ) % 10
      )
    )
  const year = /^\d{1,4}$/.test(digits) ? Number(digits) : 0
  const month = date.month
  const grid = year ? calendar(year, month, start, lang) : null
  function shift(by: number) {
    const next = month + by
    setDate({
      year: String(year + Math.floor(next / 12)),
      month: (next + 12) % 12,
    })
  }
  const table = grid && (
    <table className="monthly-sheet">
      <caption aria-live="polite">{grid.title}</caption>
      <thead>
        <tr>
          {weekdays.map((_, i) => {
            const day = weekdays[(i + start) % 7]!
            return (
              <th scope="col" key={i} aria-label={day.full}>
                <span>{day.short}</span>
                <span>{day.full}</span>
              </th>
            )
          })}
        </tr>
      </thead>
      <tbody>
        {grid.weeks.map((week, i) => (
          <tr key={i}>
            {week.map((day, j) => (
              <td key={j}>{day}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
          {m.month}
          <select
            className={selectClass}
            value={month}
            onChange={(e) =>
              setDate({ ...date, month: Number(e.currentTarget.value) })
            }
          >
            {months.map((name, i) => (
              <option key={i} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
          {m.year}
          <Input
            dir="ltr"
            autoComplete="off"
            inputMode="numeric"
            className="h-11 font-normal md:text-base"
            value={date.year}
            aria-invalid={!year && !!date.year}
            onChange={(e) => setDate({ ...date, year: e.currentTarget.value })}
          />
        </label>
        <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
          {m.start}
          <select
            className={selectClass}
            value={start}
            onChange={(e) => setStart(Number(e.currentTarget.value))}
          >
            {[1, 0, 6].map((i) => (
              <option key={i} value={i}>
                {weekdays[i]!.full}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex max-w-full items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            aria-label={m.previous}
            disabled={!grid || (year === 1 && month === 0)}
            onClick={() => shift(-1)}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <Button
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => setDate(today())}
          >
            {m.today}
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label={m.next}
            disabled={!grid || (year === 9999 && month === 11)}
            onClick={() => shift(1)}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
        <Button
          disabled={!grid}
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {table}
      {!grid && date.year && (
        <p role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {table &&
        createPortal(
          <div className="monthly-print" data-size={paper}>
            {table}
          </div>,
          document.body
        )}
    </div>
  )
}
