import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function MileageLog({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [unit, setUnit] = useState("km")
  const heading = (
    <>
      <div className="mileage-heading">
        <h2>{m.title}</h2>
        <span>{unit === "km" ? m.km : m.miles}</span>
      </div>
      <div className="mileage-info">
        {[m.driver, m.vehicle, m.period].map((label) => (
          <div key={label}>{label}</div>
        ))}
      </div>
    </>
  )
  const table = (
    <table aria-label={m.title}>
      <colgroup>
        <col className="mileage-date" />
        <col className="mileage-route" />
        <col />
      </colgroup>
      <colgroup span={2} className="mileage-number" />
      <colgroup>
        <col className="mileage-number" />
      </colgroup>
      <thead>
        <tr>
          {[m.date, m.route, m.purpose].map((label) => (
            <th key={label} scope="col" rowSpan={2}>
              {label}
            </th>
          ))}
          <th scope="colgroup" colSpan={2}>
            {m.odometer}
          </th>
          <th scope="col" rowSpan={2}>
            {m.distance} <bdi>({unit})</bdi>
          </th>
        </tr>
        <tr>
          <th scope="col">{m.start}</th>
          <th scope="col">{m.end}</th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 12 }, (_, i) => (
          <tr key={i}>
            <td />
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
          <th scope="row" colSpan={5}>
            {m.total} <bdi>({unit})</bdi>
          </th>
          <td />
        </tr>
      </tfoot>
    </table>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid items-end gap-3 sm:grid-cols-2 md:grid-cols-[1fr_1fr_auto]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.unit}
          <select
            className={selectStyle}
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="km">{m.km} (km)</option>
            <option value="mi">{m.miles} (mi)</option>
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
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div className="mileage-preview mileage-sheet">
        {heading}
        <div
          className="mileage-scroll"
          role="region"
          aria-label={m.title}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
          tabIndex={0}
        >
          {table}
        </div>
      </div>
      {ready &&
        createPortal(
          <div className="mileage-print mileage-sheet" data-size={paper}>
            {heading}
            {table}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
