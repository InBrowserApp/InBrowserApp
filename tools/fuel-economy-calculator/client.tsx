import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, units, type Trip, type Field } from "./core/economy"
import type english from "./messages/en.json"
export type Messages = typeof english

const example: Trip = {
  trip: "500",
  start: "12000",
  end: "12500",
  fuel: "40",
  distanceUnit: "km",
  fuelUnit: "L",
  mode: "trip",
}
const blank = { trip: "", start: "", end: "", fuel: "" }

export default function FuelEconomyCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(example)
  const direct = input.mode === "trip"
  const empty =
    !input.fuel && (direct ? !input.trip : !input.start && !input.end)
  const { errors, result } = calculate(input, lang)
  const labels = {
    consumption: "L/100 km",
    efficiency: "km/L",
    us: m.us,
    uk: m.uk,
    distance: m.distance,
  }
  const rows = ["consumption", "efficiency", "us", "uk", "distance"] as const
  const copy = result
    ? rows.map((k) => labels[k] + " — " + result[k]).join("\n")
    : ""
  function field(k: Field) {
    const unit = k === "fuel" ? "fuelUnit" : "distanceUnit"
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + k} className="leading-snug">
          {m[k]}
          {k === "end" && <bdi dir="ltr">({input.distanceUnit})</bdi>}
        </Label>
        <div className="flex gap-2">
          <Input
            id={id + k}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            ref={k === "trip" || k === "start" ? first : undefined}
            value={input[k]}
            onChange={(e) => set({ ...input, [k]: e.currentTarget.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + k + "error" : undefined}
          />
          {k !== "end" && (
            <select
              aria-label={m[unit]}
              dir="ltr"
              className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              value={input[unit]}
              onChange={(e) => set({ ...input, [unit]: e.currentTarget.value })}
            >
              {units[unit].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              set(
                empty
                  ? { ...example, mode: input.mode }
                  : { ...input, ...blank }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="radiogroup"
          aria-label={m.mode}
          className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1"
        >
          {(["trip", "odometer"] as const).map((mode) => (
            <label
              key={mode}
              className="grid min-h-10 cursor-pointer place-items-center rounded-lg p-1 text-center text-sm font-medium text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring forced-colors:has-checked:outline"
            >
              <input
                type="radio"
                name={id}
                className="sr-only"
                checked={input.mode === mode}
                onChange={() => set({ ...input, mode })}
              />
              {m[mode]}
            </label>
          ))}
        </div>
        {direct ? (
          field("trip")
        ) : (
          <>
            {field("start")}
            {field("end")}
          </>
        )}
        {field("fuel")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <dl aria-live="polite" className="grid divide-y">
          {rows.map((k) => (
            <div
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
              key={k}
            >
              <dt className="text-muted-foreground">
                <bdi>{labels[k]}</bdi>
              </dt>
              <dd
                className={
                  k === "distance"
                    ? "font-medium tabular-nums"
                    : "text-xl font-semibold tabular-nums"
                }
                dir="ltr"
              >
                {result?.[k] ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
