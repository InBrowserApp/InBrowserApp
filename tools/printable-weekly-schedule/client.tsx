import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import {
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import { clock, week } from "./core/week"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const hours = Array.from({ length: 25 }, (_, i) => (
  <option key={i} value={i}>
    {clock(i * 60)}
  </option>
))
const format = { calendar: "gregory", timeZone: "UTC" }

export default function PrintableWeeklySchedule({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [date, setDate] = useState<string | null>(null)
  useEffect(() => setDate(toLocalISODate(new Date())), [])
  const [dated, setDated] = useState(true)
  const [first, setFirst] = useState(1)
  const [start, setStart] = useState(8)
  const [end, setEnd] = useState(20)
  const [step, setStep] = useState(60)
  const [paper, setPaper] = useState("A4")
  const days = week(dated ? (date ?? "") : "2024-01-07", first)
  const errorId = useId()
  const error =
    start >= end ? "order" : !days && date !== null ? "invalid" : null
  function validation(issue: "order" | "invalid") {
    return error === issue
      ? { "aria-invalid": true, "aria-describedby": errorId }
      : {}
  }
  const full = new Intl.DateTimeFormat(lang, { ...format, weekday: "long" })
  const short = new Intl.DateTimeFormat(lang, { ...format, weekday: "short" })
  const number = new Intl.NumberFormat(lang)
  const range = new Intl.DateTimeFormat(lang, {
    ...format,
    dateStyle: "medium",
  })
  const sheet = days && !error && (
    <table className="weekly-sheet">
      <caption aria-live="polite">
        {dated ? range.formatRange(days[0]!, days[6]!) : m.title}
        <span className="hidden print:inline">
          {" "}
          ·{" "}
          <bdi dir="ltr">
            {clock(start * 60)}–{clock(end * 60)}
          </bdi>
        </span>
      </caption>
      <thead>
        <tr>
          <th scope="col">{m.time}</th>
          {days.map((day) => (
            <th scope="col" key={day.getTime()}>
              <span className="weekly-long">{full.format(day)}</span>
              <span className="weekly-short">{short.format(day)}</span>
              {dated && (
                <time
                  className="block"
                  dateTime={day.toISOString().slice(0, 10)}
                >
                  {number.format(day.getUTCDate())}
                </time>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: ((end - start) * 60) / step }, (_, i) => (
          <tr key={i}>
            <th scope="row" dir="ltr">
              {clock(start * 60 + i * step)}
            </th>
            {days.map((day) => (
              <td key={day.getTime()} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
  return (
    <fieldset
      disabled={date === null}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 [&_label]:grid [&_label]:min-w-0 [&_label]:content-end [&_label]:gap-2 [&_label]:text-sm [&_label]:font-medium [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark">
        <label className="md:col-span-2">
          {m.date}
          <Input
            className="h-11 w-full min-w-0 text-base font-normal md:text-base dark:scheme-dark"
            type="date"
            {...validation("invalid")}
            disabled={!dated}
            min={MIN_ISO_DATE}
            max={MAX_ISO_DATE}
            value={date ?? ""}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className="md:col-span-2">
          {m.first}
          <select
            value={first}
            onChange={(e) => setFirst(Number(e.target.value))}
          >
            {[1, 0, 6].map((i) => (
              <option key={i} value={i}>
                {full.format(Date.UTC(2024, 0, 7 + i))}
              </option>
            ))}
          </select>
        </label>
        <label>
          {m.start}
          <select
            value={start}
            {...validation("order")}
            onChange={(e) => setStart(Number(e.target.value))}
          >
            {hours.slice(0, 24)}
          </select>
        </label>
        <label>
          {m.end}
          <select
            value={end}
            {...validation("order")}
            onChange={(e) => setEnd(Number(e.target.value))}
          >
            {hours.slice(1)}
          </select>
        </label>
        <label>
          {m.slot}
          <select
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          >
            <option value={60}>{m.hour}</option>
            <option value={30}>{m.half}</option>
          </select>
        </label>
        <label>
          {m.paper}
          <select value={paper} onChange={(e) => setPaper(e.target.value)}>
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
          <input
            className="size-5"
            type="checkbox"
            checked={dated}
            onChange={(e) => setDated(e.target.checked)}
          />
          {m.dates}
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
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
      {sheet}
      {sheet &&
        date !== null &&
        createPortal(
          <div className="weekly-print" data-size={paper}>
            {sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
