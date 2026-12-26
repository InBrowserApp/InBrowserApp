/// <reference lib="es2023.intl" />
import { useState, useRef, useEffect, useId } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Known, type Readings } from "./core/power"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const units = { active: "kW", apparent: "kVA", factor: "", target: "" }
const blank = { active: "", apparent: "", factor: "", target: "" }

export default function PowerFactorCalculator({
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
  const local = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const sample = {
    active: "80",
    apparent: "100",
    factor: local(0.8),
    target: local(0.95),
  }
  const [values, setValues] = useState(sample)
  const [known, setKnown] = useState<Known>("apparent")
  const { errors, current, plan } = calculate(values, known, lang)
  const empty = ![values.active, values[known], values.target].some((v) =>
    v.trim()
  )
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
    .format
  function display(n: Decimal) {
    return n.gt(0) && n.lt("0.0005")
      ? "< " + number(0.001)
      : number(n.toFixed() as `${number}`)
  }
  function displayFactor(factor: Decimal, target?: Decimal) {
    // Rounding must not make a load appear to meet a target it falls short of.
    const digits = Math.max(6, target?.decimalPlaces() ?? 0)
    const format = new Intl.NumberFormat(lang, {
      maximumFractionDigits: digits,
    }).format
    const rounded = factor.toDecimalPlaces(digits)
    if (rounded.isZero()) return "< " + format(10 ** -digits)
    const bound = target && factor.lt(target) ? target : 1
    const prefix = factor.lt(bound) && rounded.gte(bound) ? "< " : ""
    return prefix + format(rounded.toFixed() as `${number}`)
  }
  function field(key: keyof Readings) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
          {units[key] && (
            <>
              {" "}
              <bdi dir="ltr">({units[key]})</bdi>
            </>
          )}
        </label>
        <Input
          ref={key === "active" ? first : undefined}
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={values[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={
            error ? id + key + "err" : units[key] ? undefined : id + "hint"
          }
        />
        {error && (
          <p
            id={id + key + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function row(title: string, value: Decimal | undefined, unit: string) {
    return (
      <div className={bar + " border-t pt-3"}>
        <dt className="text-sm">{title}</dt>
        <dd className="font-semibold tabular-nums">
          <bdi dir="ltr">{value ? display(value) + " " + unit : "—"}</bdi>
        </dd>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.load}</h2>
          <Button
            className="h-auto min-h-10 whitespace-normal"
            variant="outline"
            onClick={() => {
              setValues(empty ? sample : blank)
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("active")}
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">{m.known}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {(["apparent", "factor"] as const).map((k) => (
              <Button
                key={k}
                variant={k === known ? "outline" : "ghost"}
                aria-pressed={k === known}
                className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
                onClick={() => setKnown(k)}
              >
                {k === "apparent" ? "kVA" : "PF"}
              </Button>
            ))}
          </div>
        </fieldset>
        {field(known)}
        {field("target")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel}>
        <div aria-live="polite" aria-atomic="true" className="grid gap-3">
          <h2 className="font-semibold">{m.factor}</h2>
          <strong className="text-4xl font-semibold tabular-nums">
            <bdi dir="ltr">
              {current ? displayFactor(current.factor, plan?.target) : "—"}
            </bdi>
          </strong>
          <dl className="grid gap-3">
            {row(m.apparent, current?.apparent, "kVA")}
            {row(m.reactive, current?.reactive, "kvar")}
            {plan && (
              <>
                {row(m.correction, plan.correction, "kvar")}
                {row(m.after, plan.after, "kVA")}
              </>
            )}
          </dl>
          {plan?.met && <p className="text-sm">{m.met}</p>}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
