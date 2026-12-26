import { useId, useState, useEffect } from "react"
import type { Decimal } from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, defaults, scales, type Mode, type Inputs } from "./pressure"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const baseUnits = { depth: "m", gauge: "kPa" }
export default function HydrostaticPressureCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("depth")
  const [input, setInput] = useState(() => defaults(lang))
  const [units, setUnits] = useState(baseUnits)
  const { errors, result } = calculate(input, mode, units[mode], lang)
  function fmt(n: Decimal) {
    const scientific = n.e < -3 || n.e >= 10
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: scientific ? 6 : 9,
      notation: scientific ? "scientific" : "standard",
    })
  }
  const depth =
    result &&
    fmt(result.depth) + " m / " + fmt(result.depth.div(scales.depth.ft)) + " ft"
  const rows = result
    ? (["kPa", "bar", "psi"] as const).map((unit) => ({
        unit,
        gauge: fmt(result.gauge.div(scales.gauge[unit])),
        absolute: fmt(result.absolute.div(scales.gauge[unit])),
      }))
    : []
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        line(m.depth, depth!),
        ...(["gauge", "absolute"] as const).map((key) =>
          line(m[key], rows.map((r) => r[key] + " " + r.unit).join(" / "))
        ),
        line(m.density, fmt(result.density) + " kg/m³"),
        line(m.air, fmt(result.air) + " kPa"),
      ].join("\n")
    : ""
  function field(key: keyof Inputs, suffix?: string) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block leading-snug" htmlFor={id + key}>
          {m[key]}
          {suffix && (
            <>
              {" "}
              <bdi>({suffix})</bdi>
            </>
          )}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            name={key}
            id={id + key}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          />
          {!suffix && (
            <select
              className="h-11 rounded-md border border-input bg-background px-3"
              dir="ltr"
              aria-label={m.unit}
              value={units[mode]}
              onChange={(e) => setUnits({ ...units, [mode]: e.target.value })}
            >
              {Object.keys(scales[mode]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]} <bdi dir="ltr">1½ = {(1.5).toLocaleString(lang)}</bdi>
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span id={id + "known"} className="text-sm font-medium">
              {m.known}
            </span>
            <Button
              variant="ghost"
              className={button}
              onClick={() => {
                setInput(defaults(lang))
                setUnits(baseUnits)
                setMode("depth")
              }}
            >
              {m.reset}
            </Button>
          </div>
          <div
            role="group"
            aria-labelledby={id + "known"}
            className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
          >
            {(["depth", "gauge"] as const).map((k) => (
              <Button
                key={k}
                aria-pressed={mode === k}
                variant={mode === k ? "default" : "ghost"}
                onClick={() => setMode(k)}
                className={button + " flex-1"}
              >
                {m[k]}
              </Button>
            ))}
          </div>
        </div>
        {field(mode)}
        <div className="grid gap-2">
          {field("density", "kg/m³")}
          <div className="flex flex-wrap gap-2">
            {(["fresh", "sea"] as const).map((k) => (
              <Button
                key={k}
                variant="outline"
                className={button}
                onClick={() =>
                  setInput({
                    ...input,
                    density: k === "fresh" ? "1000" : "1025",
                  })
                }
              >
                {m[k]}
              </Button>
            ))}
          </div>
        </div>
        {field("air", "kPa")}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </fieldset>
      <div className={panel}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {result ? (
            <>
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">{m.depth}</span>
                <bdi
                  dir="ltr"
                  className={
                    mode === "gauge"
                      ? "text-xl font-semibold text-balance"
                      : "font-medium text-balance"
                  }
                >
                  {depth}
                </bdi>
              </div>
              <table className="w-full table-fixed text-sm">
                <thead>
                  <tr>
                    <th className="w-12"></th>
                    <th scope="col" className="pb-2 text-end font-medium">
                      {m.gauge}
                    </th>
                    <th scope="col" className="ps-2 pb-2 text-end font-medium">
                      {m.absolute}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.unit} className="border-t">
                      <th scope="row" className="py-3 text-start font-medium">
                        <bdi>{r.unit}</bdi>
                      </th>
                      <td
                        className={
                          "py-3 text-end " +
                          (mode === "depth" && r.unit === "kPa"
                            ? "font-bold"
                            : "")
                        }
                      >
                        <bdi dir="ltr">{r.gauge}</bdi>
                      </td>
                      <td className="py-3 ps-2 text-end">
                        <bdi dir="ltr">{r.absolute}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {result && (
          <ToolCopyButton
            key={copy}
            value={copy}
            className={button}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
