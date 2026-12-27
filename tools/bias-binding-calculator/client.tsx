import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { estimate, example, fields, type Mode } from "./bias"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"

function BiasDiagram() {
  const id = useId()
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 96"
      className="mx-auto w-full max-w-60 text-teal-800 dark:text-teal-300"
    >
      <defs>
        <pattern
          id={id}
          width="14.142"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(12 93) rotate(45)"
        >
          <rect width="14.142" height="14" fill="currentColor" opacity=".09" />
          <path d="M0 0V14" stroke="currentColor" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect
        x="12"
        y="3"
        width="216"
        height="90"
        rx="3"
        stroke="currentColor"
        fill={`url(#${id})`}
      />
      <path d="M12 93L102 3H122L32 93Z" fill="currentColor" opacity=".65" />
      <path
        d="M32 93L102 23M72 93A40 40 0 0 0 60.3 64.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        x="78"
        y="76"
        direction="ltr"
        className="fill-foreground text-sm font-semibold"
        strokeWidth="5"
        stroke="var(--card)"
        paintOrder="stroke"
      >
        45°
      </text>
    </svg>
  )
}

export default function BiasBindingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("square")
  const [unit, setUnit] = useState<"cm" | "in">("cm")
  const [plans, setPlans] = useState(() => ({
    cm: example("cm", lang),
    in: example("in", lang),
  }))
  const input = plans[unit]
  const update = (changes: Partial<typeof input>) =>
    setPlans({ ...plans, [unit]: { ...input, ...changes } })
  function populate(clear: boolean) {
    const sample = example(unit, lang)
    const next = { ...input }
    for (const key of fields[mode]) next[key] = clear ? "" : sample[key]
    setPlans({ ...plans, [unit]: next })
  }
  const result = estimate(mode, input, lang)
  const fmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 }).format
  const dimension = (n: number) =>
    (n < 0.001
      ? n.toLocaleString(lang, { maximumSignificantDigits: 2 })
      : fmt(n)) +
    " " +
    unit
  const rows = result.message
    ? []
    : result.side !== undefined
      ? [
          [m.side, fmt(result.side) + " × " + dimension(result.side)],
          [m.minimum, dimension(result.minimum)],
          [m.tape, dimension(result.tape)],
        ]
      : [
          [m.tape, dimension(result.tape)],
          [m.raw, dimension(result.raw)],
          [m.net, fmt(result.width) + " × " + dimension(result.length)],
        ]
  return (
    <div
      data-tool="bias-binding-calculator"
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <fieldset disabled={!ready} className={panel}>
        <div
          role="radiogroup"
          aria-label={m.mode}
          className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1"
        >
          {(["square", "yield"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-2 py-1 text-center text-sm font-medium text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                className="sr-only"
                name={id}
                checked={mode === key}
                onChange={() => setMode(key)}
              />
              {m[key]}
            </label>
          ))}
        </div>
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="grid gap-1.5 text-sm font-medium">
            {m.unit}
            <select
              className="h-11 w-full rounded-lg border bg-background px-3 text-base"
              dir="ltr"
              value={unit}
              onChange={(e) => setUnit(e.target.value as typeof unit)}
            >
              <option>cm</option>
              <option>in</option>
            </select>
          </label>
          {fields[mode].map((key) => (
            <label
              className={`grid min-w-0 gap-1.5 text-sm font-medium ${key === "strip" && mode === "square" ? "col-span-2" : ""}`}
              key={key}
            >
              {m[key]}
              <span className="relative" dir="ltr">
                <Input
                  name={key}
                  aria-label={m[key]}
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 pr-11 tabular-nums md:text-base"
                  value={input[key]}
                  aria-invalid={result.field === key}
                  aria-describedby={
                    result.field === key ? id + "error" : undefined
                  }
                  onChange={(e) => update({ [key]: e.target.value })}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground"
                >
                  {key === "loss" ? "%" : unit}
                </span>
              </span>
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className="h-auto min-h-10 whitespace-normal"
            variant="outline"
            onClick={() => populate(false)}
          >
            {m.example}
          </Button>
          <Button
            className="h-auto min-h-10 whitespace-normal"
            variant="ghost"
            onClick={() => populate(true)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className={panel + " bg-card"}>
        <div role="status" className="min-w-0">
          {result.message ? (
            <p
              id={id + "error"}
              className={
                result.message === "empty"
                  ? "text-muted-foreground"
                  : "text-destructive"
              }
            >
              {m[result.message]}
            </p>
          ) : (
            <dl className="grid gap-3 tabular-nums">
              {rows.map(([label, value], i) => (
                <div
                  key={label}
                  className={
                    i === 0
                      ? "grid gap-1 border-b pb-3"
                      : "flex flex-wrap items-baseline justify-between gap-x-2"
                  }
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd
                    dir="ltr"
                    className={
                      i === 0
                        ? "justify-self-start text-2xl font-semibold"
                        : "font-medium"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <BiasDiagram />
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
    </div>
  )
}
