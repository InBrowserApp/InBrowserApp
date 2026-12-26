/// <reference lib="es2023.intl" />
import { type ReactNode, useEffect, useState, useId, useRef } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  read,
  liters,
  type Unit,
  type Field,
  type Scale,
} from "./core/salt"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 max-w-full rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"

export default function PoolSaltCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [values, setValues] = useState(blank)
  const [unit, setUnit] = useState<Unit>("m³")
  // Keep the original measurement when switching between rounded gallon equivalents.
  const [sourceUnit, setSourceUnit] = useState<Unit>("m³")
  const [scale, setScale] = useState<Scale>("ppm")
  const [sources, setSources] = useState<{ current: Scale; target: Scale }>({
    current: "ppm",
    target: "ppm",
  })
  const calculation = calculate(values, sourceUnit, scale, lang, sources)
  const { errors, limit, result } = calculation
  const empty = Object.values(values).every((v) => !v.trim())
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
    .format
  function show(n: Decimal) {
    return n.gt(0) && n.lt(0.001)
      ? "< " + format(0.001)
      : format(n.toFixed() as `${number}`)
  }
  function display(key: Field) {
    if (key === "volume") {
      if (sourceUnit === unit) return values.volume
      const n = read(values.volume, lang)
      if (!n) return values.volume
      return new Intl.NumberFormat(lang, {
        useGrouping: false,
        maximumSignificantDigits: 8,
      }).format(
        n.mul(liters[sourceUnit]).div(liters[unit]).toFixed() as `${number}`
      )
    }
    const n = calculation[key]
    if (sources[key] === scale || !n) return values[key]
    return new Intl.NumberFormat(lang, {
      useGrouping: false,
      maximumFractionDigits: 35,
    }).format(n.toFixed() as `${number}`)
  }
  function field(key: Field, picker?: ReactNode) {
    const error = errors[key]
    return (
      <div
        className={
          picker ? "grid gap-1.5" : "row-span-3 grid min-w-0 grid-rows-subgrid"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + key} className="text-sm font-medium">
            {m[key]}
            {!picker && <bdi dir="ltr"> ({scale})</bdi>}
          </label>
          {picker}
        </div>
        <Input
          id={id + key}
          ref={key === "volume" ? first : undefined}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          inputMode="decimal"
          value={display(key)}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            if (key === "volume") setSourceUnit(unit)
            else setSources({ ...sources, [key]: scale })
            setValues({ ...values, [key]: e.target.value })
          }}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "err"
              : key === "target"
                ? id + "hint"
                : undefined
          }
        />
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {error === "range" ? (
              <bdi dir="ltr">
                0 – {limit} {scale}
              </bdi>
            ) : (
              m[error]
            )}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.inputs}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              if (empty) {
                setUnit("m³")
                setSourceUnit("m³")
                setScale("ppm")
                setSources({ current: "ppm", target: "ppm" })
              }
              setValues(
                empty
                  ? { volume: "50", current: "2500", target: "3200" }
                  : blank
              )
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field(
          "volume",
          <select
            dir="ltr"
            className={select}
            aria-label={m.unit}
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>m³</option>
            <option>L</option>
            <option value="us">{m.us}</option>
            <option value="imperial">{m.imperial}</option>
          </select>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
          <label className="text-sm font-medium" htmlFor={id + "scale"}>
            {m.salinity}
          </label>
          <select
            id={id + "scale"}
            className={select}
            dir="ltr"
            value={scale}
            onChange={(e) => setScale(e.target.value as Scale)}
          >
            <option>ppm</option>
            <option>g/L</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("current")}
          {field("target")}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel}>
        <h2 className="font-semibold">{m.result}</h2>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4"
        >
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 tabular-nums">
                {(["kg", "lb"] as const).map((k) => (
                  <bdi
                    dir="ltr"
                    key={k}
                    className={
                      k === "kg"
                        ? "text-3xl font-semibold"
                        : "text-xl text-muted-foreground"
                    }
                  >
                    {show(result[k])} {k}
                  </bdi>
                ))}
              </div>
              {result.gap.gt(0) && (
                <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-muted p-3 text-sm">
                  {m.gap}
                  <strong>
                    <bdi dir="ltr">
                      {show(result.gap)} {scale}
                    </bdi>
                  </strong>
                </div>
              )}
              <p className="text-sm">
                {result.gap.lt(0)
                  ? m.high
                  : result.gap.eq(0)
                    ? m.equal
                    : m.note}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
