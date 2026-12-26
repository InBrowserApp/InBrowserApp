import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  defaults,
  example,
  fields,
  units,
  type Mode,
} from "./core/timer"
import type english from "./messages/en.json"
export type Messages = typeof english

function Wave({
  duty,
  label,
  time,
}: {
  duty?: number
  label: string
  time: string
}) {
  const end = duty === undefined ? 272 : 20 + 160 * duty
  const marker = duty === undefined ? end : 180
  return (
    <svg
      role="img"
      aria-label={label}
      className="w-full [direction:ltr]"
      viewBox="0 0 360 105"
    >
      <path d="M20 12H340M20 72H340" className="stroke-border" />
      <path
        d={`M20 5V80 M${marker} 5V80`}
        className="stroke-muted-foreground"
        strokeDasharray="3 4"
      />
      <path
        d={
          `M4 72H20V12H${end}V72` +
          (duty === undefined ? "H352" : `H180V12H${end + 160}V72H340V12H356`)
        }
        fill="none"
        strokeWidth="3"
        className="stroke-sky-700 dark:stroke-sky-400"
      />
      <g className="fill-muted-foreground text-[13px]" textAnchor="middle">
        <text x="20" y="99">
          0
        </text>
        <text x={marker} y="99">
          {time}
        </text>
      </g>
    </svg>
  )
}
function quantity(n: number, lang: string, frequency = false) {
  const scales: [number, string][] = frequency
    ? [
        [1e6, "MHz"],
        [1e3, "kHz"],
        [1, "Hz"],
      ]
    : [
        [1, "s"],
        [1e-3, "ms"],
        [1e-6, "µs"],
        [1e-9, "ns"],
      ]
  const [factor, unit] =
    scales.find(([scale]) => n >= scale) ?? scales[scales.length - 1]!
  const value = n / factor
  return (
    value.toLocaleString(lang, {
      maximumSignificantDigits: 6,
      useGrouping: false,
      notation: value < 1e-4 || value >= 1e7 ? "scientific" : "standard",
    }) +
    " " +
    unit
  )
}
function percent(duty: number, lang: string) {
  const rounded = Number((100 * duty).toFixed(4))
  const formatted = (rounded / 100).toLocaleString(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  return (rounded === 100 ? "< " : rounded === 50 ? "> " : "") + formatted
}

export default function Timer555({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("astable")
  const [values, setValues] = useState(example)
  const [scales, setScales] = useState(defaults)
  const { errors, result } = calculate(values, scales, mode, lang)
  const mono = mode === "monostable"
  const labels = {
    a: m.resistor + (mono ? " (R)" : " (RA)"),
    b: m.resistor + " (RB)",
    c: m.capacitor + " (C)",
  }
  const time = (n: number) => quantity(n, lang)
  function row(label: string, value: string, main = false) {
    return (
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd
          dir="ltr"
          className={main ? "text-2xl font-semibold" : "font-medium"}
        >
          {value}
        </dd>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["astable", "monostable"] as const).map((k) => (
            <Button
              key={k}
              className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
              aria-pressed={mode === k}
              variant={mode === k ? "default" : "ghost"}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields.map((k) => {
          if (mono && k === "b") return null
          const error = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label htmlFor={id + k}>{labels[k]}</Label>
              <div className="flex gap-2">
                <Input
                  id={id + k}
                  dir="ltr"
                  className="h-11 min-w-0 text-base"
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={32}
                  value={values[k]}
                  onChange={(e) =>
                    setValues({ ...values, [k]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "err" : undefined}
                />
                <select
                  className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2"
                  dir="ltr"
                  aria-label={m.unit.replace("{field}", labels[k])}
                  value={scales[k]}
                  onChange={(e) =>
                    setScales({ ...scales, [k]: e.target.value })
                  }
                >
                  {Object.keys(units[k]).map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
              </div>
              {error && (
                <p
                  role="alert"
                  id={id + k + "err"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <Button
          className="h-auto min-h-10 justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => {
            setValues(example)
            setScales(defaults)
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div
        role="status"
        className="grid min-w-0 content-center gap-5 rounded-xl border bg-muted/30 p-4 tabular-nums sm:p-5"
      >
        {result ? (
          <>
            <dl className="grid gap-3">
              {result.pulse !== undefined ? (
                row(m.pulse, time(result.pulse), true)
              ) : (
                <>
                  {row(
                    m.frequency,
                    quantity(result.frequency, lang, true),
                    true
                  )}
                  {row(m.duty, percent(result.duty, lang))}
                  {row(m.period, time(result.period))}
                  {row(m.high, time(result.high))}
                  {row(m.low, time(result.low))}
                </>
              )}
            </dl>
            <div className="grid gap-3 border-t pt-4">
              <span className="text-sm font-medium">{m.wave}</span>
              <Wave
                duty={result.duty}
                label={m.wave}
                time={time(result.pulse ?? result.period)}
              />
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </div>
    </div>
  )
}
