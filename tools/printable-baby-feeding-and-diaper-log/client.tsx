import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import {
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  parseISODateInput,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const rows = Array.from({ length: 16 }, (_, i) => i)
export default function BabyLog({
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
  const [unit, setUnit] = useState("mL")
  const errorId = useId()
  const day = parseISODateInput(date ?? "")
  const ready = date !== undefined
  const invalid = ready && !blank && !day
  const sheet = !invalid && (
    <div className="baby-log-sheet">
      <h2>{m.title}</h2>
      <div className="baby-log-info">
        <div>{m.name}</div>
        <div>
          {m.date}
          {!blank && day && (
            <time dateTime={date}>
              {new Intl.DateTimeFormat(lang, {
                calendar: "gregory",
                timeZone: "UTC",
                dateStyle: "medium",
              }).format(day)}
            </time>
          )}
        </div>
      </div>
      <div className="baby-log-tables">
        <table>
          <caption>{m.feeds}</caption>
          <thead>
            <tr>
              <th scope="col">{m.time}</th>
              <th scope="col">{m.left}</th>
              <th scope="col">{m.right}</th>
              <th scope="col">
                {m.bottle} <bdi dir="ltr">({unit})</bdi>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i}>
                <td />
                <td />
                <td />
                <td />
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>{m.changes}</caption>
          <thead>
            <tr>
              <th scope="col">{m.time}</th>
              <th scope="col">{m.wet}</th>
              <th scope="col">{m.stool}</th>
              <th scope="col">{m.notes}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i}>
                <td />
                <td>
                  <span />
                </td>
                <td>
                  <span />
                </td>
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="baby-log-notes">
        <strong>{m.handoff}</strong>
        <div />
        <div />
        <div />
      </div>
    </div>
  )
  return (
    <fieldset
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      disabled={!ready}
    >
      <div className="grid min-w-0 grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.date}
          {/* Reset native date segments that can remain visible for an invalid date. */}
          <Input
            key={blank ? "blank" : "dated"}
            className="h-11 font-normal md:text-base dark:scheme-dark"
            type="date"
            min={MIN_ISO_DATE}
            max={MAX_ISO_DATE}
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
          {m.unit}
          <select
            className={select}
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            dir="ltr"
          >
            <option>mL</option>
            <option>US fl oz</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.paper}
          <select
            className={select}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <Button
          disabled={invalid}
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
          <div className="baby-log-print" data-size={paper}>
            {invalid ? <p>{m.invalid}</p> : sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
