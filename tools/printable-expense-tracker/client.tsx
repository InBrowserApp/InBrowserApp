import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function ExpenseTracker({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const columns = [m.date, m.item, m.category, m.method, m.amount]
  const sheet = (
    <>
      <h2>{m.title}</h2>
      <div className="expense-tracker-info">
        <div>{m.period}</div>
        <div>{m.currency}</div>
      </div>
      <div
        className="expense-tracker-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              {columns.map((label) => (
                <th scope="col" key={label}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 20 }, (_, i) => (
              <tr key={i}>
                {columns.map((label) => (
                  <td key={label} />
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={columns.length - 1}>
                {m.total}
              </th>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-[minmax(0,16rem)_auto] sm:justify-start">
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
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div className="expense-tracker-preview expense-tracker-sheet">
        {sheet}
      </div>
      {ready &&
        createPortal(
          <div
            className="expense-tracker-print expense-tracker-sheet"
            data-size={paper}
          >
            {sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
