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

export default function BloodPressureLog({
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
    <div className="bp-sheet">
      <div className="bp-head">
        <h2>{m.title}</h2>
        {days[0] && (
          <p aria-live="polite">{range.formatRange(days[0], days[6]!)}</p>
        )}
      </div>
      <div className="bp-name">{m.name}</div>
      <p>{m.order}</p>
      <table aria-label={m.title}>
        <colgroup>
          <col style={{ width: "14%" }} />
          <col style={{ width: "16%" }} />
          <col span={2} style={{ width: "18%" }} />
          <col style={{ width: "13%" }} />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">{m.date}</th>
            <th scope="col">{m.time}</th>
            {[m.first, m.second].map((label) => (
              <th key={label} scope="col">
                {label}
                <span dir="ltr">mmHg</span>
              </th>
            ))}
            <th scope="col">
              {m.pulse}
              <span>{m.bpm}</span>
            </th>
            <th scope="col">{m.notes}</th>
          </tr>
        </thead>
        {days.map((day, i) => (
          <tbody key={i}>
            {[m.morning, m.evening].map((period, j) => (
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
                <td>/</td>
                <td>/</td>
                <td />
                <td />
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
  const ready = date !== undefined
  const invalid = ready && !days
  return (
    <fieldset
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      disabled={!ready}
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.start}
          <Input
            className="h-11 w-full min-w-0 text-base font-normal md:text-base dark:scheme-dark"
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
      {sheet && <div className="bp-preview">{sheet}</div>}
      {ready &&
        createPortal(
          <div className="bp-print" data-size={paper}>
            {sheet ?? <p>{m.invalid}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
