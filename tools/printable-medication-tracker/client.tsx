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
const slots = Array.from({ length: 7 }, (_, i) => i)
const rows = Array.from({ length: 10 }, (_, i) => (
  <tr key={i}>
    <td />
    <td />
    <td />
    {slots.map((j) => (
      <td key={j} className="med-check" />
    ))}
  </tr>
))

export default function MedicationTracker({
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
  const ready = date !== undefined
  const start =
    !blank && date && date <= MAX_START ? parseISODateInput(date) : null
  const invalid = ready && !blank && !start
  const options = { calendar: "gregory", timeZone: "UTC" }
  const range = new Intl.DateTimeFormat(lang, {
    ...options,
    dateStyle: "medium",
  })
  const weekday = new Intl.DateTimeFormat(lang, {
    ...options,
    weekday: "short",
  })
  const dayNumber = new Intl.NumberFormat(lang).format
  const short = new Intl.DateTimeFormat(lang, {
    ...options,
    month: "numeric",
    day: "numeric",
  })
  const sheet = ready && !invalid && (
    <div className="med-sheet">
      <div className="med-heading">
        <h2>{m.title}</h2>
        {start && (
          <p aria-live="polite">
            {range.formatRange(start, shiftCalendarDays(start, 6)!)}
          </p>
        )}
      </div>
      <div className="med-line">{m.name}</div>
      <p>{m.guide}</p>
      <div
        className="med-grid"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <colgroup>
            <col style={{ width: "25%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "10%" }} />
            <col span={7} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{m.medicine}</th>
              <th scope="col">{m.dose}</th>
              <th scope="col">{m.time}</th>
              {slots.map((i) => {
                const day = start && shiftCalendarDays(start, i)
                return (
                  <th scope="col" key={i}>
                    {day && (
                      <time
                        dateTime={toISODate(day)}
                        aria-label={range.format(day)}
                      >
                        <span className="med-full">
                          {weekday.format(day)}
                          <span>{short.format(day)}</span>
                        </span>
                        <span className="med-day">
                          {dayNumber(day.getUTCDate())}
                        </span>
                      </time>
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
      <div className="med-line">{m.notes}</div>
    </div>
  )
  return (
    <fieldset
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      disabled={!ready}
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.start}
          <Input
            className="h-11 font-normal md:text-base dark:scheme-dark"
            type="date"
            min={MIN_ISO_DATE}
            max={MAX_START}
            value={date ?? ""}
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
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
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
      {sheet && <div className="med-preview">{sheet}</div>}
      {ready &&
        createPortal(
          <div className="med-print" data-size={paper}>
            {sheet || <p>{m.invalid}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
