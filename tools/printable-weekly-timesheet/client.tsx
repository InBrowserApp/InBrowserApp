import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import {
  MAX_WEEK_START,
  MIN_ISO_DATE,
  toISODate,
  toLocalISODate,
  weekStarting,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function WeeklyTimesheet({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [date, setDate] = useState<string>()
  useEffect(() => setDate(toLocalISODate(new Date())), [])
  const [blank, setBlank] = useState(false)
  const [paper, setPaper] = useState("A4")
  const errorId = useId()
  const days = blank ? Array<null>(7).fill(null) : weekStarting(date ?? "")
  const options = { calendar: "gregory", timeZone: "UTC" }
  const short = new Intl.DateTimeFormat(lang, {
    ...options,
    month: "numeric",
    day: "numeric",
  })
  const weekday = new Intl.DateTimeFormat(lang, {
    ...options,
    weekday: "short",
  })
  const range = new Intl.DateTimeFormat(lang, {
    ...options,
    dateStyle: "medium",
  })
  const sheet = days && (
    <div className="timesheet-sheet">
      <div className="timesheet-head">
        <h2>{m.title}</h2>
        {days[0] && (
          <p aria-live="polite">{range.formatRange(days[0], days[6]!)}</p>
        )}
      </div>
      <div className="timesheet-name">{m.name}</div>
      <div
        className="timesheet-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <colgroup>
            <col style={{ width: "15%" }} />
            <col span={2} style={{ width: "13%" }} />
            <col style={{ width: "17%" }} />
            <col style={{ width: "15%" }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              {[m.date, m.in, m.out, m.break, m.hours, m.notes].map((label) => (
                <th scope="col" key={label}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, i) => (
              <tr key={i}>
                <th scope="row">
                  {day && (
                    <time dateTime={toISODate(day)}>
                      {weekday.format(day)}
                      <span>{short.format(day)}</span>
                    </time>
                  )}
                </th>
                <td />
                <td />
                <td />
                <td />
                <td />
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={4}>
                {m.total}
              </th>
              <td />
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="timesheet-signatures">
        <div>{m.employee}</div>
        <div>{m.supervisor}</div>
      </div>
    </div>
  )
  const ready = date !== undefined
  const invalid = ready && !days
  return (
    <fieldset
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      disabled={!ready}
    >
      <div className="grid min-w-0 grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.start}
          {/* Reset native date segments that can remain visible for an invalid date. */}
          <Input
            key={blank ? "blank" : "dated"}
            className="h-11 font-normal md:text-base dark:scheme-dark"
            type="date"
            min={MIN_ISO_DATE}
            max={MAX_WEEK_START}
            value={blank ? "" : (date ?? "")}
            disabled={blank}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={invalid ? errorId : undefined}
          />
        </label>
        <label className="flex min-h-11 w-fit items-center gap-2 text-sm font-medium">
          <input
            className="size-5 shrink-0"
            type="checkbox"
            checked={blank}
            onChange={(e) => setBlank(e.target.checked)}
          />
          {m.blank}
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.paper}
          <select
            className={selectStyle}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <Button
          disabled={!sheet}
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {invalid && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {sheet}
      {ready &&
        createPortal(
          <div className="timesheet-print" data-size={paper}>
            {sheet ?? <p>{m.invalid}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
