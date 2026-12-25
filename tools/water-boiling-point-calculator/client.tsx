import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, scale, units, type Mode, type Unit } from "./core/boiling"
import type english from "./messages/en.json"
export type Messages = typeof english
const example: Record<Mode, { value: string; unit: Unit; displayUnit?: Unit }> =
  {
    altitude: { value: "2000", unit: "m" },
    pressure: { value: "90", unit: "kPa" },
  }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function WaterBoilingPointCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("altitude")
  const [inputs, setInputs] = useState(example)
  const source = inputs[mode]
  const unit = source.displayUnit ?? source.unit
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const height = mode === "altitude"
  const label = height ? m.height : m.local
  const { result, range } = calculate(source.value, source.unit, lang)
  // A unit switch only changes presentation. Never recalculate from a rounded conversion.
  const value =
    result && unit !== source.unit
      ? number(result.base / scale[unit])
      : source.value
  const empty = !value.trim()
  function number(n: number, digits = 6) {
    return n
      .toLocaleString(lang, {
        useGrouping: false,
        maximumFractionDigits: digits,
      })
      .replace(/\p{Bidi_Control}/gu, "")
  }
  function temperature(n: number, delta = false) {
    return (Math.abs(n) < 0.05 ? 0 : n)
      .toLocaleString(lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
        signDisplay: delta ? "exceptZero" : "auto",
      })
      .replace(/\p{Bidi_Control}/gu, "")
  }
  function pair(c: number, f: number, delta = false) {
    return temperature(c, delta) + " °C / " + temperature(f, delta) + " °F"
  }
  const point = result && pair(result.celsius, result.fahrenheit)
  const rows = result
    ? [
        [
          height ? m.estimated : m.measured,
          number(result.pressure, 3) + " kPa",
        ],
        [m.difference, pair(result.delta, result.delta * 1.8, true)],
      ]
    : []
  const copy = point
    ? [[label, value.trim() + " " + unit], [m.result, point], ...rows]
        .map(
          ([key, text]) =>
            key +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 id={id + "mode"} className="font-semibold">
            {m.mode}
          </h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              setInputs({
                ...inputs,
                [mode]: empty ? example[mode] : { value: "", unit },
              })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id + "mode"}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["altitude", "pressure"] as const).map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "ghost"}
              aria-pressed={mode === k}
              className={button + " min-w-0 flex-auto px-2 py-2"}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label htmlFor={id} className="text-sm font-medium">
            {label}
          </label>
          <div className="flex min-w-0 gap-2" dir="ltr">
            <Input
              ref={first}
              id={id}
              inputMode={height ? "text" : "decimal"}
              autoComplete="off"
              className="h-11 min-w-0 tabular-nums md:text-base"
              aria-invalid={!!range}
              aria-describedby={id + "hint" + (range ? " " + id + "error" : "")}
              value={value}
              onChange={(e) =>
                setInputs({
                  ...inputs,
                  [mode]: {
                    value: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    unit,
                  },
                })
              }
            />
            <select
              className="h-11 w-24 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => {
                const next = e.target.value as Unit
                setInputs({
                  ...inputs,
                  [mode]: result
                    ? { ...source, displayUnit: next }
                    : { value, unit: next },
                })
              }}
            >
              {units[mode].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
          {range && (
            <p
              id={id + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.range}{" "}
              <bdi dir="ltr">
                {range.map((n) => number(n)).join(" – ")} {unit}
              </bdi>
            </p>
          )}
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {height ? m.heightHint : m.pressureHint}
          </p>
        </div>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {point ? (
          <>
            <output
              dir="ltr"
              aria-label={m.result}
              className="rounded-lg bg-muted p-4 text-center text-2xl font-semibold tabular-nums"
            >
              {point}
            </output>
            <dl className="grid divide-y">
              {rows.map(([key, text]) => (
                <div key={key} className={bar + " py-2"}>
                  <dt className="text-sm">{key}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{text}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : !range ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
