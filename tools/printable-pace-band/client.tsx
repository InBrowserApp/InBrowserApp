import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Flag } from "@workspace/ui/icons"
import { plan, races } from "./core/band"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function PaceBand({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const errorId = useId()
  const [race, setRace] = useState<keyof typeof races>("full")
  const [unit, setUnit] = useState<"km" | "mi">("km")
  const [fields, setFields] = useState({
    hours: "4",
    minutes: "00",
    seconds: "00",
  })
  const [paper, setPaper] = useState("A4")
  const { band, invalid } = plan(race, unit, fields)
  const count = band?.splits.length ?? 0
  const rows = count > 21 ? Math.ceil(count / 2) : count
  const strip = band && (
    <div className="pace-strip" dir="ltr">
      <div className="pace-top">
        <b>{races[race]} km</b>
        <span>
          {band.pace}/{unit}
        </span>
      </div>
      <ol
        style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
        aria-label={m[unit]}
      >
        {band.splits.map(({ mark, time }) => (
          <li
            key={mark}
            className={mark > rows ? "border-l border-current" : undefined}
          >
            <b>{mark}</b> <span>{time}</span>
          </li>
        ))}
      </ol>
      <div className="pace-finish">
        <Flag aria-label={m.finish} role="img" />
        {band.finish}
      </div>
    </div>
  )
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5"
      >
        <label className="grid min-w-0 gap-2 font-medium">
          {m.race}
          <select
            className={select}
            value={race}
            onChange={(e) => setRace(e.target.value as keyof typeof races)}
          >
            {(["five", "ten", "half", "full"] as const).map((key) => (
              <option value={key} key={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </label>
        <fieldset
          className="min-w-0"
          aria-describedby={band ? undefined : errorId}
        >
          <legend className="mb-2 font-medium">{m.time}</legend>
          <div className="grid grid-cols-3 gap-2">
            {(["hours", "minutes", "seconds"] as const).map((key) => (
              <label
                key={key}
                className="grid min-w-0 grid-rows-[1fr_auto] gap-1.5 text-sm text-muted-foreground"
              >
                {m[key]}
                <Input
                  dir="ltr"
                  className="h-11 min-w-0 text-foreground tabular-nums md:text-base"
                  inputMode="numeric"
                  placeholder="0"
                  value={fields[key]}
                  aria-invalid={invalid[key]}
                  onChange={(e) =>
                    setFields({ ...fields, [key]: e.target.value })
                  }
                />
              </label>
            ))}
          </div>
          {!band && (
            <p
              id={errorId}
              role="alert"
              className="mt-2 text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
        </fieldset>
        <label className="grid min-w-0 gap-2 font-medium">
          {m.unit}
          <select
            className={select}
            value={unit}
            onChange={(e) => setUnit(e.target.value as "km" | "mi")}
          >
            <option value="km">{m.km}</option>
            <option value="mi">{m.mi}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 font-medium">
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
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!band}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </fieldset>
      {band && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="font-medium">{m.preview}</h2>
          <p className="text-sm text-muted-foreground">{m.elapsed}</p>
          {strip}
        </section>
      )}
      {ready &&
        createPortal(
          <div className="pace-print" data-size={paper}>
            {band ? (
              <>
                {strip}
                <div>
                  <p>{m.instructions}</p>
                  <div className="pace-check" dir="ltr">
                    50 mm
                  </div>
                </div>
              </>
            ) : (
              m.invalid
            )}
          </div>,
          document.body
        )}
    </div>
  )
}
