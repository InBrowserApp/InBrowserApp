import { useEffect, useState, useId, useRef } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Eraser, BookOpen } from "@workspace/ui/icons"
import {
  bases,
  calculate,
  example,
  waterUnits,
  weights,
  type Basis,
} from "./core/brine"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function BrineCalculator({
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
  const [basis, setBasis] = useState<Basis>("combined")
  const [values, setValues] = useState(example)
  const [waterUnit, setWaterUnit] = useState<keyof typeof waterUnits>("mL")
  const [vegetableUnit, setVegetableUnit] = useState<keyof typeof weights>("g")
  const { result, errors } = calculate(
    values,
    basis,
    waterUnit,
    vegetableUnit,
    lang
  )
  const fields: (keyof typeof example)[] = []
  if (basis !== "dry") fields.push("water")
  if (basis !== "waterOnly") fields.push("vegetables")
  fields.push("percent")
  const empty = fields.every((key) => !values[key].trim())
  function reset() {
    if (empty) {
      setValues(example)
      setBasis("combined")
      setWaterUnit("mL")
      setVegetableUnit("g")
    } else {
      setValues({ water: "", vegetables: "", percent: "" })
      first.current?.focus()
    }
  }
  const number = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  }).format
  function format(n: Decimal) {
    return n.e < -4 || n.e >= 10
      ? number(n.div("1e" + n.e).toNumber()) + "e" + n.e
      : number(n.toNumber())
  }
  const grams = result ? format(result.salt) + " g" : ""
  const ounces = result ? format(result.ounces) + " oz" : ""
  const formula = result
    ? format(result.base) + " g × " + format(result.percent) + "% ≈ " + grams
    : ""
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = [
    m[basis],
    m.result + " · " + isolate(grams + " / " + ounces),
    isolate(formula),
  ].join("\n")
  function field(key: keyof typeof example) {
    const error = errors[key]
    const water = key === "water"
    const unit = key === "percent" ? "%" : water ? waterUnit : vegetableUnit
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <span className="sr-only" id={id + key + "unit"}>
          {unit}
        </span>
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div className="flex items-center gap-2">
          <Input
            id={id + key}
            ref={key === fields[0] ? first : undefined}
            className="h-11 min-w-0 md:text-base"
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            value={values[key]}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })}
            onFocus={(e) => e.currentTarget.select()}
            aria-invalid={!!error}
            aria-describedby={
              id + key + "unit" + (error ? " " + id + key + "error" : "")
            }
          />
          {key === "percent" ? (
            <span
              className={
                /[%٪％]/.test(values.percent) ? "invisible px-3" : "px-3"
              }
            >
              %
            </span>
          ) : (
            <select
              dir="ltr"
              className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              aria-label={water ? m.waterUnit : m.vegetableUnit}
              value={unit}
              onChange={(e) =>
                water
                  ? setWaterUnit(e.target.value as keyof typeof waterUnits)
                  : setVegetableUnit(e.target.value as keyof typeof weights)
              }
            >
              {Object.keys(water ? waterUnits : weights).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {water && (unit === "oz" || unit === "US fl oz") && (
          <bdi className="text-sm text-muted-foreground" dir="ltr">
            1 oz ≈ {number(28.35)} g · 1 US fl oz ≈ {number(29.57)} mL
          </bdi>
        )}
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.recipe}</h2>
          <Button variant="ghost" className={action} onClick={reset}>
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <fieldset className="grid min-w-0 gap-1">
          <legend className="mb-2 text-sm font-medium">{m.basis}</legend>
          {bases.map((b) => (
            <label
              key={b}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                name={id}
                checked={b === basis}
                onChange={() => setBasis(b)}
              />
              {m[b]}
            </label>
          ))}
        </fieldset>
        {fields.map(field)}
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-3">
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {grams}
                </bdi>
                <bdi dir="ltr" className="text-muted-foreground">
                  {ounces}
                </bdi>
              </div>
              <div className="grid gap-1 border-t pt-4">
                <p className="text-sm text-muted-foreground">
                  {m.base} · {m[basis]}
                </p>
                <bdi dir="ltr" className="justify-self-start font-medium">
                  {formula}
                </bdi>
              </div>
            </>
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
