import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { coordinate, solve } from "./core/segment"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["-1", "2", "0", "5", "6", "0"]
const labels = ["x₁", "y₁", "z₁", "x₂", "y₂", "z₂"]
const outputs = ["distance", "midpoint", "delta", "squared"] as const

function Plot({ dx, dy }: { dx: number; dy: number }) {
  const scale = Math.min(112 / Math.abs(dx), 64 / Math.abs(dy))
  const x = dx * scale,
    y = -dy * scale
  // Put the labels on the side opposite the dashed corner (x, -y).
  const steep = Math.abs(y) > Math.abs(x)
  const labelX = steep ? (x > 0 ? -18 : 18) : 0
  const labelY = steep ? 5 : y > 0 ? 21 : -12
  return (
    <svg
      viewBox="-160 -96 320 192"
      aria-hidden="true"
      direction="ltr"
      className="max-h-60 w-full rounded-xl bg-muted/50"
    >
      <path
        d={`M${-x} ${-y}H${x}V${y}`}
        fill="none"
        strokeDasharray="4 3"
        className="stroke-muted-foreground"
      />
      <line
        x1={-x}
        y1={-y}
        x2={x}
        y2={y}
        strokeWidth="2"
        className="stroke-sky-700 dark:stroke-sky-400"
      />
      <g textAnchor="middle" className="fill-foreground text-sm font-semibold">
        {["A", "M", "B"].map((label, i) => {
          const sign = i - 1
          return (
            <g key={label} transform={`translate(${sign * x} ${sign * y})`}>
              <circle
                r="4"
                className={
                  sign === 0 ? "fill-sky-700 dark:fill-sky-400" : undefined
                }
              />
              <text x={labelX} y={labelY}>
                {label}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
export default function DistanceAndMidpointCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, setValues] = useState(example)
  const [dimension, setDimension] = useState(2)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const hint = useId()
  const indices = dimension === 2 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4, 5]
  const points = indices.map((i) => coordinate(values[i]!, lang))
  const empty = points.every((point) => point === null)
  const invalid = points.includes("invalid")
  const result = solve(points, lang)
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = result
    ? outputs.map((key) => m[key] + ": " + isolate(result[key])).join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.points}</h2>
          <div
            role="group"
            aria-label={m.dimension}
            className="flex gap-1 rounded-lg bg-muted p-1"
          >
            {[2, 3].map((d) => (
              <Button
                key={d}
                type="button"
                variant={d === dimension ? "default" : "ghost"}
                aria-pressed={d === dimension}
                onClick={() => setDimension(d)}
                className="h-10"
              >
                {d}D
              </Button>
            ))}
          </div>
        </div>
        <div
          dir="ltr"
          className={
            dimension === 2
              ? "grid grid-cols-2 gap-3"
              : "grid grid-cols-3 gap-3"
          }
        >
          {indices.map((i, j) => (
            <label key={i} className="grid min-w-0 gap-1 text-sm font-medium">
              {labels[i]}
              <Input
                ref={i === 0 ? first : undefined}
                value={values[i]}
                className="h-11 min-w-0 font-mono"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={points[j] === "invalid"}
                aria-describedby={
                  points[j] === "invalid" ? hint + "-error" : hint
                }
                onChange={(e) =>
                  setValues(
                    values.map((v, k) =>
                      i === k
                        ? e.target.value.replace(/\p{Bidi_Control}/gu, "")
                        : v
                    )
                  )
                }
              />
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" id={hint}>
          {m.hint}
        </p>
        {invalid && (
          <p
            role="alert"
            id={hint + "-error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <Button
          type="button"
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => {
            setValues(empty ? example : example.map(() => ""))
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-3">
              {outputs.map((key) => (
                <div
                  className="grid min-w-0 gap-1 border-t pt-3 first:border-0 first:pt-0"
                  key={key}
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd
                    dir="ltr"
                    className={
                      key === "distance"
                        ? "text-2xl font-semibold"
                        : "text-lg font-medium"
                    }
                  >
                    {result[key]}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {invalid ? "—" : m.empty}
            </p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
      {result && dimension === 2 && result.offsets.some((v) => v !== 0) && (
        <div className="md:col-span-2">
          <Plot dx={result.offsets[0]!} dy={result.offsets[1]!} />
        </div>
      )}
    </fieldset>
  )
}
