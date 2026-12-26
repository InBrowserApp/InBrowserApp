import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, fields, type Unit } from "./core/wet-bulb"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-11 h-auto max-w-full whitespace-normal"

export default function WetBulbCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const defaults = example(lang)
  const [input, set] = useState(defaults)
  const [unit, setUnit] = useState<Unit>("°C")
  const { errors, result, converted } = calculate(input, unit, lang)
  const units = { air: unit, humidity: "%", pressure: "hPa" }
  const format = (n: number, suffix: string, places = 1) =>
    (Math.abs(n) < 0.5 * 10 ** -places ? 0 : n).toLocaleString(lang, {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
    }) +
    " " +
    suffix
  function temperatures(c: number, delta = false) {
    const a = format(c, "°C")
    const b = format(c * 1.8 + (delta ? 0 : 32), "°F")
    return unit === "°C" ? [a, b] : [b, a]
  }
  function displayResult() {
    if (!result) return null
    const wet = temperatures(result.wet)
    const rows = [
      [m.difference, temperatures(result.difference, true).join(" / ")],
      [m.ratio, format(result.ratio, "g/kg", result.ratio < 0.01 ? 4 : 2)],
      [m.enthalpy, format(result.enthalpy, "kJ/kg")],
    ] as const
    const copy = [
      ...fields.map((k) => [m[k], input[k].trim() + " " + units[k]]),
      [m.result, wet.join(" / ")],
      ...rows,
      [m.basis],
    ]
      .map((row) => row.join("\t"))
      .join("\n")
    return { wet, rows, copy }
  }
  const display = displayResult()
  const copy = display?.copy ?? ""
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <section className={panel + " bg-card"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.readings}</h2>
          <Button
            size="sm"
            className={action}
            variant="ghost"
            disabled={
              unit === "°C" && fields.every((k) => input[k] === defaults[k])
            }
            onClick={() => {
              set(defaults)
              setUnit("°C")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {fields.map((k) => {
          const invalid = errors.has(k)
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label htmlFor={id + k} className="text-sm font-medium">
                {m[k]}
                {k !== "air" && " (" + units[k] + ")"}
              </label>
              <div className="flex gap-2">
                <Input
                  id={id + k}
                  dir="ltr"
                  autoComplete="off"
                  inputMode={k === "air" ? "text" : "decimal"}
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  value={input[k]}
                  onChange={(e) => set({ ...input, [k]: e.target.value })}
                  aria-invalid={invalid}
                  aria-describedby={
                    invalid
                      ? id + k + "error"
                      : k === "pressure"
                        ? id + "hint"
                        : undefined
                  }
                />
                {k === "air" && (
                  <select
                    dir="ltr"
                    className="h-11 min-w-20 rounded-md border bg-background px-2 dark:scheme-dark"
                    aria-label={m.air + " (°C / °F)"}
                    value={unit}
                    onChange={() => {
                      set({ ...input, air: converted })
                      setUnit(unit === "°C" ? "°F" : "°C")
                    }}
                  >
                    <option>°C</option>
                    <option>°F</option>
                  </select>
                )}
              </div>
              {invalid && (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m[`${k}Error`]}
                </p>
              )}
            </div>
          )
        })}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {display ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {display.wet[0]}
                </bdi>
                <bdi dir="ltr" className="text-lg text-muted-foreground">
                  {display.wet[1]}
                </bdi>
              </div>
              <dl className="grid gap-3 border-t pt-4 text-sm">
                {display.rows.map(([label, value]) => (
                  <div className={bar} key={label}>
                    <dt>{label}</dt>
                    <dd className="font-semibold">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted-foreground">{m.basis}</p>
            </>
          ) : (
            <p>{m.empty}</p>
          )}
        </div>
        <p className="border-t pt-4 text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
