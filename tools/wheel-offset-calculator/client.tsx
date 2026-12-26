import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { measure, sides, fields } from "./core/wheel"
import type english from "./messages/en.json"
export type Messages = typeof english
const empty = { width: "", offset: "" }
const action = "min-h-10 h-auto whitespace-normal"
export default function WheelOffsetCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example = {
    current: { width: (7.5).toLocaleString(lang), offset: "45" },
    replacement: { width: (8.5).toLocaleString(lang), offset: "35" },
  }
  const [wheels, setWheels] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { current, replacement } = wheels
  const blank = sides.every((s) => fields.every((f) => !wheels[s][f].trim()))
  const measurements = {
    current: measure(current, lang),
    replacement: measure(replacement, lang),
  }
  const a = measurements.current.span,
    b = measurements.replacement.span
  function results() {
    if (!a || !b)
      return <p className="text-sm text-muted-foreground">{m.empty}</p>
    const min = Math.min(0, +a.left, +b.left),
      max = Math.max(0, +a.right, +b.right)
    const x = (value: number) => 5 + (310 * (value - min)) / (max - min)
    const format = new Intl.NumberFormat(lang, {
      useGrouping: false,
      maximumSignificantDigits: 16,
    }).format
    return (
      <>
        <dl className="grid grid-cols-2 gap-3">
          {(
            [
              [m.outer, b.right.minus(a.right), m.out, m.in],
              [m.inner, b.left.minus(a.left), m.more, m.less],
            ] as const
          ).map(([label, delta, positive, negative]) => (
            <div
              key={label}
              className="row-span-3 grid grid-rows-subgrid gap-1"
            >
              <dt className="text-sm font-medium">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                <bdi dir="ltr">{format(delta.abs().toNumber())} mm</bdi>
              </dd>
              <dd className="text-sm text-muted-foreground">
                {delta.isZero() ? m.same : delta.gt(0) ? positive : negative}
              </dd>
            </div>
          ))}
        </dl>
        <div
          aria-hidden="true"
          dir="ltr"
          className="border-t pt-4 text-xs text-muted-foreground"
        >
          <div className="flex justify-between gap-3">
            <bdi>{m.suspension}</bdi>
            <bdi>{m.fender}</bdi>
          </div>
          <svg viewBox="0 0 320 76" className="w-full">
            {[a, b].map((span, i) => {
              const l = x(+span.left),
                r = x(+span.right)
              return (
                <g
                  key={i}
                  transform={`translate(0 ${i ? 54 : 22})`}
                  className={i ? "text-primary" : "text-muted-foreground"}
                  fill="currentColor"
                >
                  <rect
                    x={l}
                    y="-7"
                    width={r - l}
                    height="14"
                    rx="2"
                    opacity=".24"
                  />
                  <path
                    d={`M${l} -11v22 M${r} -11v22 M${l} 0H${r}`}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </g>
              )
            })}
            <path
              d={`M${x(0)} 0v76`}
              stroke="currentColor"
              strokeDasharray="4 3"
              strokeWidth="1.5"
            />
          </svg>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {sides.map((s) => (
              <span key={s} className="flex items-center gap-1.5">
                <span
                  className={
                    "h-2 w-4 rounded-sm " +
                    (s === "current" ? "bg-muted-foreground" : "bg-primary")
                  }
                />
                <bdi>{m[s]}</bdi>
              </span>
            ))}
            <span className="flex items-center gap-1.5">
              <span className="w-4 border-t-2 border-dashed border-current" />
              <bdi>{m.mount}</bdi>
            </span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5"
      >
        {sides.map((s) => (
          <fieldset key={s} className="min-w-0">
            <legend className="mb-3 font-medium">{m[s]}</legend>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
              {fields.map((f) => {
                const name = id + s + f
                const error = measurements[s].errors.has(f)
                return (
                  <div
                    key={f}
                    className="row-span-3 grid min-w-0 grid-rows-subgrid"
                  >
                    <Label htmlFor={name} className="self-end leading-snug">
                      {m[f]}
                    </Label>
                    <Input
                      id={name}
                      dir="ltr"
                      inputMode={f === "width" ? "decimal" : "text"}
                      autoComplete="off"
                      className="h-11 text-base"
                      value={wheels[s][f]}
                      aria-invalid={error}
                      aria-describedby={error ? name + "error" : undefined}
                      onChange={(e) =>
                        setWheels({
                          ...wheels,
                          [s]: { ...wheels[s], [f]: e.target.value },
                        })
                      }
                    />
                    {error && (
                      <p
                        className="text-sm text-destructive"
                        role="alert"
                        id={name + "error"}
                      >
                        {f === "width" ? m.invalidWidth : m.invalidOffset}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={blank}
            onClick={() =>
              setWheels({ current: replacement, replacement: current })
            }
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              setWheels(
                blank ? example : { current: empty, replacement: empty }
              )
            }
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
      </fieldset>
      <div
        role="status"
        className="grid min-w-0 content-center gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5"
      >
        {results()}
      </div>
    </div>
  )
}
