/// <reference lib="es2023.intl" />
import type Decimal from "decimal.js"
import { useEffect, useState, useRef, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, units, type Inputs } from "./core/force"
import type english from "./messages/en.json"
export type Messages = typeof english
const fields = ["bore", "rod", "pressure"] as const
const directions = ["push", "pull"] as const
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function HydraulicCylinderCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const scientific = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 4,
  }).format
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
    .format
  function number(n: Decimal) {
    const text = n.toFixed() as `${number}`
    if (n.gte(1e9) || (n.gt(0) && n.lt("0.0001"))) return scientific(text)
    return n.lt(1) ? small(text) : format(text)
  }
  const example: Inputs = {
    bore: { value: format(100), unit: "mm" },
    rod: { value: format(50), unit: "mm" },
    pressure: { value: format(100), unit: "bar" },
  }
  const [input, setInput] = useState(example)
  const empty = fields.every((k) => !input[k].value.trim())
  const { result, errors } = calculate(input, lang)
  const values =
    result &&
    directions.map((key) => {
      const d = result[key]
      return {
        key,
        kn: number(d.kn) + " kN",
        lbf: number(d.lbf) + " lbf",
        area: number(d.area) + " " + input.bore.unit + "²",
      }
    })
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = values
    ? [
        ...fields.map(
          (k) =>
            m[k] + " · " + isolate(input[k].value.trim() + " " + input[k].unit)
        ),
        ...values.map(
          (d) =>
            m[d.key] +
            " · " +
            isolate(d.kn + " · " + d.lbf) +
            " · " +
            m.area +
            " " +
            isolate(d.area)
        ),
        m.note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <h2 className="font-semibold">{m.input}</h2>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput(
                empty
                  ? example
                  : {
                      bore: { ...input.bore, value: "" },
                      rod: { ...input.rod, value: "" },
                      pressure: { ...input.pressure, value: "" },
                    }
              )
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = errors[k]
          const fieldId = id + k
          const field = input[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label htmlFor={fieldId} className="text-sm font-medium">
                {m[k]}
              </label>
              <div className="flex min-w-0 gap-2">
                <Input
                  ref={k === "bore" ? first : undefined}
                  id={fieldId}
                  dir="ltr"
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  autoComplete="off"
                  inputMode="decimal"
                  value={field.value}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: { ...field, value: e.target.value },
                    })
                  }
                  aria-invalid={!!error}
                  aria-describedby={
                    fieldId +
                    "unit" +
                    (error || k === "bore" ? " " + fieldId + "help" : "")
                  }
                />
                <span className="sr-only" id={fieldId + "unit"}>
                  {field.unit}
                </span>
                <select
                  dir="ltr"
                  className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                  value={field.unit}
                  aria-label={m.unit.replace("{field}", m[k])}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: { ...field, unit: e.target.value },
                    })
                  }
                >
                  {Object.keys(units[k]).map((unit) => (
                    <option key={unit}>{unit}</option>
                  ))}
                </select>
              </div>
              {error ? (
                <p
                  role="alert"
                  id={fieldId + "help"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              ) : (
                k === "bore" && (
                  <p
                    id={fieldId + "help"}
                    className="text-sm text-muted-foreground"
                  >
                    {m.hint}
                  </p>
                )
              )}
            </div>
          )
        })}
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !values}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          {result && values ? (
            values.map((d) => (
              <div
                key={d.key}
                className="flex items-center gap-3 border-b pb-4 sm:gap-5"
              >
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  className="size-12 shrink-0 sm:size-16"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="30"
                    className="fill-sky-600 dark:fill-sky-400"
                  />
                  {d.key === "pull" && (
                    <circle
                      cx="32"
                      cy="32"
                      r={30 * result.ratio}
                      className="fill-card"
                    />
                  )}
                </svg>
                <div className="grid min-w-0 gap-1">
                  <h3 className="text-sm font-medium">{m[d.key]}</h3>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <strong className="text-2xl tracking-tight">
                      <bdi dir="ltr">{d.kn}</bdi>
                    </strong>
                    <bdi dir="ltr">{d.lbf}</bdi>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {m.area}{" "}
                    <bdi dir="ltr" className="inline-block max-w-full">
                      {d.area}
                    </bdi>
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
