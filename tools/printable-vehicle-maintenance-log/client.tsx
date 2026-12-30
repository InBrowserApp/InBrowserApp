import { useState, useEffect, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectStyle =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function VehicleMaintenanceLog({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [unit, setUnit] = useState("km")
  const [vehicle, setVehicle] = useState("")
  const hint = useId()
  const name = vehicle.trim()
  const invalid = /^.{33}/su.test(name)
  const sheet = (
    <>
      <h2>{m.title}</h2>
      <div className="service-log-name">
        {m.vehicle}
        <bdi>{name}</bdi>
      </div>
      <div
        className="service-log-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              <th scope="col">{m.date}</th>
              <th scope="col">
                {m.odometer}
                <br />
                <bdi>({unit})</bdi>
              </th>
              <th scope="col">{m.work}</th>
              <th scope="col">{m.shop}</th>
              <th scope="col">{m.cost}</th>
              <th scope="col">
                {m.due}
                <br />
                <span className="font-normal">{m.when}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }, (_, i) => (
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
        </table>
      </div>
    </>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-3 md:grid-cols-[2fr_1fr_1fr] md:gap-y-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
        <div className="grid min-w-0 content-start gap-2 md:row-span-3 md:grid-rows-subgrid">
          <label
            htmlFor={hint + "vehicle"}
            className="self-end text-sm font-medium"
          >
            {m.name}
          </label>
          <Input
            id={hint + "vehicle"}
            className="h-11 md:text-base"
            dir="auto"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={hint}
            autoComplete="off"
          />
          <p
            id={hint}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={invalid ? "alert" : undefined}
          >
            {invalid ? m.long : m.hint}
          </p>
        </div>
        <label className="grid min-w-0 content-start gap-2 self-end text-sm font-medium md:row-span-3 md:grid-rows-subgrid">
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
        <label className="grid min-w-0 content-start gap-2 self-end text-sm font-medium md:row-span-3 md:grid-rows-subgrid">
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
          className="h-auto min-h-11 max-w-full self-start whitespace-normal md:col-span-3 lg:col-span-1 lg:col-start-4 lg:row-start-2"
          disabled={invalid}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {!invalid && (
        <div className="service-log-preview service-log-sheet">{sheet}</div>
      )}
      {ready &&
        createPortal(
          <div
            className="service-log-print service-log-sheet"
            data-size={paper}
          >
            {invalid ? m.long : sheet}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
