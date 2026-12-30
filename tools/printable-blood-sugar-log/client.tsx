import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import {
  MIN_ISO_DATE,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import { MAX_START, week } from "./core/week"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function BloodSugarLog({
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
  const [unit, setUnit] = useState("mg/dL")
  const errorId = useId()
  const days = blank ? Array<null>(7).fill(null) : week(date ?? "")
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
    <div className="glucose-sheet">
      <div className="glucose-head">
        <h2>
          {m.title} <bdi dir="ltr">({unit})</bdi>
        </h2>
        {days[0] && (
          <p aria-live="polite">{range.formatRange(days[0], days[6]!)}</p>
        )}
      </div>
      <div className="glucose-name">{m.name}</div>
      <div
        className="glucose-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <colgroup>
            <col style={{ width: "14%" }} />
            <col style={{ width: "12%" }} />
            <col span={4} style={{ width: "13%" }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              {[
                m.date,
                m.timing,
                m.breakfast,
                m.lunch,
                m.dinner,
                m.bedtime,
                m.notes,
              ].map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          {days.map((day, i) => (
            <tbody key={i}>
              {[m.before, m.after].map((period, j) => (
                <tr key={period}>
                  {j === 0 && (
                    <th rowSpan={2} scope="rowgroup">
                      {day && (
                        <time dateTime={toISODate(day)}>
                          {weekday.format(day)}
                          <span>{short.format(day)}</span>
                        </time>
                      )}
                    </th>
                  )}
                  <th scope="row">{period}</th>
                  <td />
                  <td />
                  <td />
                  {j === 0 && (
                    <>
                      <td rowSpan={2} />
                      <td rowSpan={2} />
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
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
      <div className="grid min-w-0 grid-cols-[1fr_1.25fr] items-end gap-3 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium max-sm:col-span-2">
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
        <label className="flex min-h-11 w-fit items-center gap-2 text-sm font-medium max-sm:col-span-2">
          <input
            className="size-5 shrink-0"
            type="checkbox"
            checked={blank}
            onChange={(e) => setBlank(e.target.checked)}
          />
          {m.blank}
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.unit}
          <select
            dir="ltr"
            className={selectStyle}
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option>mg/dL</option>
            <option>mmol/L</option>
          </select>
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
          className="h-auto min-h-11 max-w-full whitespace-normal max-lg:col-span-2"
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
          <div className="glucose-print" data-size={paper}>
            {sheet ?? <p>{m.invalid}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
