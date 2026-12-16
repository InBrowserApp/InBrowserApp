import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { coordinate, solve } from "./core/slope"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["1", "2", "7", "6"]
const labels = ["x₁", "y₁", "x₂", "y₂"]

function Plot({
  a,
  b,
  originX,
  originY,
}: {
  a: number
  b: number
  originX: number
  originY: number
}) {
  const steep = Math.abs(b) > Math.abs(a)
  const ox = steep ? (a < 0 ? -20 : 20) : 0
  const oy = steep ? 0 : b < 0 ? -18 : 18
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox="-160 -100 320 200"
      className="max-h-64 w-full rounded-xl bg-muted/50"
    >
      <g className="stroke-muted-foreground/50">
        {Math.abs(originX) < 320 && <path d={`M${originX} -100v200`} />}
        {Math.abs(originY) < 100 && <path d={`M-320 ${originY}h640`} />}
      </g>
      <path
        d={`M${-a} ${-b}H${a}V${b}`}
        fill="none"
        strokeDasharray="4 3"
        className="stroke-foreground/60"
      />
      <line
        x1={-3 * a}
        y1={-3 * b}
        x2={3 * a}
        y2={3 * b}
        strokeWidth="2"
        className="stroke-sky-700 dark:stroke-sky-400"
      />
      <g className="fill-foreground text-sm font-semibold" textAnchor="middle">
        <circle cx={-a} cy={-b} r="4" />
        <text x={-a - ox} y={-b - oy + 5}>
          P₁
        </text>
        <circle cx={a} cy={b} r="4" />
        <text x={a + ox} y={b + oy + 5}>
          P₂
        </text>
      </g>
    </svg>
  )
}

export default function SlopeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, setValues] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const hint = useId()
  const empty = values.every((v) => !v)
  const points = values.map((v) => coordinate(v, lang))
  const invalid = points.includes("invalid")
  const result = solve(points)
  const line = result === "same" ? null : result
  const rows = line
    ? [
        [m.slope, line.slope ?? m.vertical],
        [m.equation, line.equation],
        [m.rise, line.rise],
        [m.run, line.run],
      ]
    : []
  const copy = rows.map((row) => row.join(": ")).join("\n")
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.points}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setValues(empty ? example : ["", "", "", ""])
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div dir="ltr" className="grid grid-cols-2 gap-3">
          {labels.map((label, i) => (
            <label
              key={label}
              className="flex min-w-0 items-center gap-2 font-medium"
            >
              <span className="shrink-0 whitespace-nowrap">{label}</span>
              <Input
                ref={i === 0 ? first : undefined}
                value={values[i]}
                className="h-11 min-w-0 font-mono"
                autoComplete="off"
                spellCheck={false}
                placeholder={empty ? example[i] : undefined}
                aria-invalid={points[i] === "invalid"}
                aria-describedby={
                  points[i] === "invalid" ? hint + "-error" : hint
                }
                onChange={(e) =>
                  setValues(
                    values.map((v, j) => (j === i ? e.currentTarget.value : v))
                  )
                }
              />
            </label>
          ))}
        </div>
        <p id={hint} className="text-sm text-muted-foreground">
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
      </div>
      <div className="min-w-0 rounded-xl border bg-card p-4 sm:p-5 md:col-start-2 md:row-span-2 md:row-start-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.slope}</h2>
          {line && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {line ? (
            <dl className="divide-y">
              {rows.map(([name, value], i) => (
                <div key={name} className="grid gap-1 py-3 md:py-6">
                  <dt
                    className={
                      i === 0 ? "sr-only" : "text-sm text-muted-foreground"
                    }
                  >
                    {name}
                  </dt>
                  <dd
                    dir={value === m.vertical ? "auto" : "ltr"}
                    className={
                      i === 0 ? "text-3xl font-semibold" : "font-mono text-xl"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              {invalid ? "—" : result === "same" ? m.same : m.empty}
            </p>
          )}
        </div>
      </div>
      {line && <Plot {...line.plot} />}
    </fieldset>
  )
}
