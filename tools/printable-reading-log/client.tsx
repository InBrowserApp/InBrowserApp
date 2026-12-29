import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import {
  MIN_ISO_DATE,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const MAX_START = "9999-12-25"
const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function ReadingLog({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  // undefined before hydration, null for incomplete input, "" for a cleared date.
  const [date, setDate] = useState<string | null>()
  useEffect(() => setDate(toLocalISODate(new Date())), [])
  const [blank, setBlank] = useState(false)
  const [paper, setPaper] = useState("A4")
  const errorId = useId()
  const ready = date !== undefined
  const start = blank ? null : parseISODateInput(date ?? "")
  const end = start && shiftCalendarDays(start, 6)
  const invalid = ready && !blank && date !== "" && !end
  // Clearing the final date segment can change badInput without a change event.
  function readDate({ currentTarget }: React.SyntheticEvent<HTMLInputElement>) {
    setDate(currentTarget.validity.badInput ? null : currentTarget.value)
  }
  const options = { calendar: "gregory", timeZone: "UTC" }
  const range = new Intl.DateTimeFormat(lang, {
    ...options,
    dateStyle: "medium",
  })
  const weekday = new Intl.DateTimeFormat(lang, {
    ...options,
    weekday: "short",
  })
  const short = new Intl.DateTimeFormat(lang, {
    ...options,
    month: "numeric",
    day: "numeric",
  })
  const sheet = ready && !invalid && (
    <div className="reading-sheet" data-blank={blank}>
      <div className="reading-heading">
        <h2>{m.title}</h2>
        {start && end && (
          <p aria-live="polite">{range.formatRange(start, end)}</p>
        )}
      </div>
      <div className="reading-line">{m.name}</div>
      <table aria-label={m.title}>
        <thead>
          <tr>
            {[m.date, m.book, m.pages, m.minutes, m.notes].map((label) => (
              <th scope="col" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: blank ? 15 : 7 }, (_, i) => {
            const day = start && shiftCalendarDays(start, i)
            return (
              <tr key={i}>
                <td>
                  {day && (
                    <time dateTime={toISODate(day)}>
                      {weekday.format(day)}
                      <span>{short.format(day)}</span>
                    </time>
                  )}
                </td>
                <td />
                <td />
                <td />
                <td />
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2}>
              {m.total}
            </th>
            <td />
            <td />
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  )
  return (
    <fieldset
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      disabled={!ready}
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.layout}
          <select
            className={selectStyle}
            value={blank ? "blank" : "weekly"}
            onChange={(e) => setBlank(e.target.value === "blank")}
          >
            <option value="weekly">{m.weekly}</option>
            <option value="blank">{m.blank}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.start}
          <Input
            className="h-11 font-normal md:text-base dark:scheme-dark"
            type="date"
            min={MIN_ISO_DATE}
            max={MAX_START}
            value={blank ? "" : (date ?? "")}
            disabled={blank}
            onChange={readDate}
            onKeyUp={readDate}
            onBlur={readDate}
            aria-invalid={invalid}
            aria-describedby={invalid ? errorId : undefined}
          />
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
      {sheet && <div className="reading-preview">{sheet}</div>}
      {ready &&
        createPortal(
          <div className="reading-print" data-size={paper}>
            {sheet || <p>{m.invalid}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
