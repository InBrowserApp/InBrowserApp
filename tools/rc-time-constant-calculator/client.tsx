import { useId, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  defaults,
  units,
  fraction,
  type Mode,
} from "./core/rc"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal max-w-full"
function plotPoint(mode: Mode, t: number) {
  return [52 + t * 60, 176 - 160 * fraction(mode, t)]
}
function curvePoints(mode: Mode) {
  return Array.from({ length: 101 }, (_, i) =>
    plotPoint(mode, i / 20).join(",")
  ).join(" ")
}
const curves = {
  charge: curvePoints("charge"),
  discharge: curvePoints("discharge"),
}
function Curve({
  mode,
  time,
  label,
}: {
  mode: Mode
  time: number | null
  label: string
}) {
  const marker =
    time !== null && time <= 5 + 1e-12
      ? plotPoint(mode, Math.min(time, 5))
      : null
  return (
    <svg
      className="w-full [direction:ltr]"
      viewBox="0 0 368 206"
      role="img"
      aria-label={label}
    >
      <g className="fill-muted-foreground text-[13px]">
        {[0, 50, 100].map((n) => (
          <g key={n} transform={"translate(0 " + (176 - 1.6 * n) + ")"}>
            <text x="44" y="4" textAnchor="end">
              {n}%
            </text>
            <path d="M52 0h300" className="stroke-border" />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={"translate(" + (52 + 60 * i) + " 0)"}>
            <path d="M0 16v160" className="stroke-border" />
            <text textAnchor="middle" y="196">
              {i === 0 ? "0" : i + "τ"}
            </text>
          </g>
        ))}
      </g>
      <polyline
        fill="none"
        strokeWidth="3"
        className="stroke-sky-700 dark:stroke-sky-400"
        points={curves[mode]}
      />
      {marker && (
        <g>
          <path
            d={"M52 " + marker[1] + "H" + marker[0] + "V176"}
            stroke="currentColor"
            strokeDasharray="4 3"
            fill="none"
          />
          <circle
            cx={marker[0]}
            cy={marker[1]}
            r="5"
            className="fill-foreground stroke-background"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  )
}
function number(value: number, lang: string) {
  return value.toLocaleString(lang, {
    maximumSignificantDigits: 7,
    useGrouping: false,
    notation:
      value >= 1e9 || (value > 0 && value < 1e-5) ? "scientific" : "standard",
  })
}
function duration(t: number | null, lang: string) {
  if (t === null) return "—"
  const rounded = Number(t.toPrecision(7))
  const [scale, suffix] =
    rounded === 0 || rounded >= 1
      ? ([1, "s"] as const)
      : rounded >= 1e-3
        ? ([1e3, "ms"] as const)
        : rounded >= 1e-6
          ? ([1e6, "µs"] as const)
          : ([1e9, "ns"] as const)
  return number(t * scale, lang) + " " + suffix
}
export default function RcTimeConstantCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const example = {
    r: "10",
    c: "100",
    full: "5",
    elapsed: "1",
    target: number(3.3, lang),
  }
  const [values, setValues] = useState(example)
  const [mode, setMode] = useState<Mode>("charge")
  const [scales, setScales] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { errors, tau, full, elapsed, target, time, voltage, crossing } =
    calculate(values, scales, mode, lang)
  const volts = (n: number | null) =>
    n === null ? "—" : number(n, lang) + " V"
  const isolate = (s: string) => "\u2066" + s + "\u2069"
  const labels = { ...m, full: mode === "charge" ? m.supply : m.initial }
  const rows = [
    [m.tau + " (τ)", duration(tau, lang)],
    [m.five + " (5τ)", duration(tau ? tau * 5 : null, lang)],
    [
      m.voltage.replace("{time}", isolate(duration(elapsed, lang))),
      volts(voltage),
    ],
    [
      m.threshold.replace(
        "{voltage}",
        isolate(target === null ? "—" : values.target.trim() + " V")
      ),
      duration(crossing, lang),
    ],
  ] as const
  const copy = [
    m[mode],
    ...fields
      .slice(0, 3)
      .map(
        (k) => labels[k] + " · " + isolate(values[k] + " " + (scales[k] ?? "V"))
      ),
    ...rows.map(([key, value]) => key + " · " + isolate(value)),
  ].join("\n")
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel} aria-label={m.mode}>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["charge", "discharge"] as const).map((k) => (
            <Button
              key={k}
              type="button"
              className={action}
              variant={k === mode ? "default" : "ghost"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields.map((k) => {
          const error = errors[k]
          const choices = units[k]
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label className="block leading-snug" htmlFor={id + k}>
                {labels[k]}
                {(k === "r" || k === "c") && (
                  <bdi dir="ltr"> ({k.toUpperCase()})</bdi>
                )}
              </Label>
              <div className="flex min-w-0 items-center gap-2">
                <Input
                  id={id + k}
                  dir="ltr"
                  className="h-11 min-w-0 md:text-base"
                  autoComplete="off"
                  inputMode="decimal"
                  maxLength={32}
                  value={values[k]}
                  onChange={(e) =>
                    setValues({ ...values, [k]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "err" : undefined}
                />
                {choices ? (
                  <select
                    dir="ltr"
                    className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2"
                    aria-label={m.unit.replace("{field}", labels[k])}
                    value={scales[k]}
                    onChange={(e) =>
                      setScales({ ...scales, [k]: e.target.value })
                    }
                  >
                    {Object.keys(choices).map((unit) => (
                      <option key={unit}>{unit}</option>
                    ))}
                  </select>
                ) : (
                  <span className="w-20 shrink-0 px-2">V</span>
                )}
              </div>
              {error && (
                <p
                  id={id + k + "err"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error].replace(
                    "{voltage}",
                    isolate(values.full.trim() + " V")
                  )}
                </p>
              )}
            </div>
          )
        })}
        <Button
          variant="outline"
          className={action + " justify-self-start"}
          type="button"
          onClick={() => {
            setValues(example)
            setScales(defaults)
            setMode("charge")
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div className={panel + " content-start bg-muted/30"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.curve}</span>
          <ToolCopyButton
            key={copy}
            className={action}
            disabled={crossing === null || voltage === null}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {tau && full ? (
          <Curve mode={mode} time={time} label={m.curve + " · " + m[mode]} />
        ) : (
          <div className="grid aspect-[368/206] place-items-center">
            τ = R × C
          </div>
        )}
        <dl
          className="grid gap-3 border-t pt-4 tabular-nums"
          aria-live="polite"
        >
          {rows.map(([key, value], i) => (
            <div
              key={i}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-muted-foreground">{key}</dt>
              <dd
                className={
                  i === 0 ? "text-2xl font-semibold" : "text-lg font-medium"
                }
              >
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
