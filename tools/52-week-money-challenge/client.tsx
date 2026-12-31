import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import { schedule, stepCents } from "./core/schedule"
import "./print.css"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const label = "grid min-w-0 content-end gap-2 text-sm font-medium"
export default function MoneyChallenge({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [step, setStep] = useState("1")
  const [reverse, setReverse] = useState(false)
  const [start, setStart] = useState("")
  const [invalidDate, setInvalidDate] = useState(false)
  const [paper, setPaper] = useState("A4")
  // Editing a partial date can change validity while the input value stays empty.
  function syncDate({ currentTarget }: React.SyntheticEvent<HTMLInputElement>) {
    setStart(currentTarget.value)
    setInvalidDate(!currentTarget.validity.valid)
  }
  const cents = stepCents(step, lang)
  const error =
    [!cents && m.error, invalidDate && m.dateError].filter(Boolean).join(" ") ||
    undefined
  const rows = cents && !invalidDate ? schedule(cents, reverse, start) : []
  const numbers = new Intl.NumberFormat(lang, {
    minimumFractionDigits: cents && cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  })
  const dates = new Intl.DateTimeFormat(lang, {
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
    calendar: "gregory",
  })
  const firstDate = rows[0]?.date
  const last = rows.at(-1)
  const sheet = last && (
    <>
      <div className="challenge-heading">
        <div>
          <h2>{m.title}</h2>
          {firstDate !== undefined && last.date !== undefined && (
            <p>
              {new Intl.DateTimeFormat(lang, {
                dateStyle: "medium",
                timeZone: "UTC",
                calendar: "gregory",
              }).formatRange(firstDate, last.date)}
            </p>
          )}
        </div>
        <p role="status">
          {m.goal}{" "}
          <strong>
            <bdi dir="ltr">{numbers.format(last.total / 100)}</bdi>
          </strong>
        </p>
      </div>
      <div className="challenge-halves">
        {[0, 26].map((offset) => (
          <table key={offset}>
            <thead>
              <tr>
                <th scope="col">{m.week}</th>
                {start && <th scope="col">{m.date}</th>}
                <th scope="col">{m.amount}</th>
                <th scope="col">{m.total}</th>
                <th scope="col">{m.done}</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(offset, offset + 26).map((row) => (
                <tr key={row.week}>
                  <th scope="row">{row.week.toLocaleString(lang)}</th>
                  {row.date !== undefined && <td>{dates.format(row.date)}</td>}
                  <td>
                    <bdi dir="ltr">{numbers.format(row.amount / 100)}</bdi>
                  </td>
                  <td>
                    <bdi dir="ltr">{numbers.format(row.total / 100)}</bdi>
                  </td>
                  <td>
                    <span className="challenge-box" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className={label}>
          {m.step}
          <Input
            className="h-11 md:text-base"
            dir="ltr"
            inputMode="decimal"
            value={step}
            onChange={(e) => setStep(e.target.value)}
            aria-invalid={!cents}
            aria-describedby={!cents ? id : undefined}
          />
        </label>
        <label className={label}>
          {m.order}
          <select
            className={select}
            value={reverse ? "down" : "up"}
            onChange={(e) => setReverse(e.target.value === "down")}
          >
            <option value="up">{m.up}</option>
            <option value="down">{m.down}</option>
          </select>
        </label>
        <label className={label}>
          {m.start}
          <Input
            type="date"
            min="1000-01-01"
            max="9998-12-31"
            className="h-11 min-w-0 md:text-base dark:scheme-dark"
            onChange={syncDate}
            onKeyUp={syncDate}
            onBlur={syncDate}
            aria-invalid={invalidDate}
            aria-describedby={invalidDate ? id : undefined}
          />
        </label>
        <label className={label}>
          {m.paper}
          <select
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
            className={select}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
      </div>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <p
          id={id}
          role={error ? "alert" : undefined}
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error ?? m.hint}
        </p>
        <Button
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!!error}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {sheet && <div className="challenge-sheet min-w-0">{sheet}</div>}
      {ready &&
        createPortal(
          <div className="challenge-sheet challenge-print" data-size={paper}>
            {error ?? sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
