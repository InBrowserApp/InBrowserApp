import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  convertDistance,
  degrees,
  initial,
  type Inputs,
  type Source,
  type Unit,
} from "./core/fov"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
const label = "text-sm font-medium"

function Fan({ angle }: { angle: number }) {
  const radian = (angle * Math.PI) / 360
  const x = Math.sin(radian) * 60
  const y = -Math.cos(radian) * 60
  return (
    <svg
      viewBox="-65 -66 130 74"
      aria-hidden="true"
      className="mx-auto w-full max-w-48 text-primary"
    >
      <path
        d="M-60 0A60 60 0 0 1 60 0"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".23"
        strokeDasharray="3 3"
      />
      <path
        d={`M0 0L${-x} ${y}A60 60 0 0 1 ${x} ${y}Z`}
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle r="3" fill="currentColor" />
    </svg>
  )
}

export default function GamingFovCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState<Source>("horizontal")
  const [input, setInput] = useState(initial)
  const [unit, setUnit] = useState<Unit>("cm")
  const [enteredUnit, setEnteredUnit] = useState<Unit>("cm")
  const result = calculate(input, source, enteredUnit, lang)
  const monitor = source === "monitor"
  function field(key: keyof Inputs) {
    const error = result.errors[key]
    const ratio = key === "width" || key === "height"
    const distance = key === "distance"
    return (
      <div
        className={
          ratio
            ? "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
            : "grid min-w-0 gap-1.5"
        }
      >
        <label className={label + " self-end"} htmlFor={id + key}>
          {m[key]}
          {key === "angle" && " (°)"}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            inputMode={ratio ? "numeric" : "decimal"}
            autoComplete="off"
            dir="ltr"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={
              distance && unit !== enteredUnit
                ? convertDistance(input.distance, enteredUnit, lang)
                : input[key]
            }
            onChange={(e) => {
              if (distance) setEnteredUnit(unit)
              setInput({ ...input, [key]: e.target.value })
            }}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {distance && (
            <select
              className={select + " shrink-0"}
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={card}>
        <div className="grid min-w-0 gap-1.5">
          <label className={label} htmlFor={id}>
            {m.source}
          </label>
          <select
            className={select}
            id={id}
            value={source}
            onChange={(e) => setSource(e.target.value as Source)}
          >
            {(["horizontal", "vertical", "monitor"] as const).map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        {monitor ? (
          <>
            {field("diagonal")}
            {field("distance")}
          </>
        ) : (
          field("angle")
        )}
        <div role="group" aria-label={m.ratio} className="grid min-w-0 gap-2">
          <p className={label}>{m.ratio}</p>
          <div dir="ltr" className="grid grid-cols-5 gap-1">
            {["16:9", "16:10", "21:9", "32:9", "4:3"].map((ratio) => {
              const [width, height] = ratio.split(":")
              const active = input.width === width && input.height === height
              return (
                <Button
                  className="min-h-11 min-w-0 px-0"
                  variant={active ? "default" : "outline"}
                  key={ratio}
                  aria-pressed={active}
                  onClick={() =>
                    setInput({ ...input, width: width!, height: height! })
                  }
                >
                  {ratio}
                </Button>
              )
            })}
          </div>
          <div className="grid grid-cols-2 gap-x-3">
            {field("width")}
            {field("height")}
          </div>
        </div>
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => {
            setSource("horizontal")
            setInput(initial)
            setUnit("cm")
            setEnteredUnit("cm")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
      <section className={card}>
        <div aria-live="polite">
          {result.horizontal !== undefined && result.vertical !== undefined ? (
            <div className="grid grid-cols-2 gap-2">
              {(["horizontal", "vertical"] as const).map((axis) => (
                <div
                  key={axis}
                  className="row-span-3 grid grid-rows-subgrid gap-2 rounded-lg bg-muted p-2 text-center sm:p-3"
                >
                  <p className={label + " self-end"}>{m[axis]}</p>
                  <p className="text-xl font-semibold tabular-nums lg:text-3xl">
                    <bdi dir="ltr">{degrees(result[axis]!, lang)}</bdi>
                  </p>
                  <Fan angle={result[axis]!} />
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {monitor ? m.screenHint : m.hint}
        </p>
      </section>
    </fieldset>
  )
}
