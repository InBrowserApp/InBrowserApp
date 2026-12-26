import { useEffect, useId, useState } from "react"
import type { Decimal } from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, densities, type Inputs, type Unit } from "./core/filament"
import type english from "./messages/en.json"

export type Messages = typeof english
type Material = keyof typeof densities | "custom"
const initial = { gross: "", tare: "", density: "", job: "" }
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base"
const label = "text-sm font-medium"
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function RemainingFilamentCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(initial)
  const [material, setMaterial] = useState<Material>("PLA")
  const [diameter, setDiameter] = useState(1.75)
  const [unit, setUnit] = useState<Unit>("g")
  const local = (value: number) => value.toLocaleString(lang)
  const { errors, grams, meters, balance } = calculate(
    {
      ...input,
      density:
        material === "custom" ? input.density : local(densities[material]),
    },
    diameter,
    unit,
    lang
  )
  const empty = !Object.values(input).some((value) => value.trim())
  function amount(value: Decimal | undefined, suffix: Unit) {
    if (!value) return "—"
    const n = value.abs()
    return (
      <bdi dir="ltr">
        {n
          .toNumber()
          .toLocaleString(
            lang,
            n.e < -6 || n.e > 9
              ? { notation: "scientific", maximumSignificantDigits: 5 }
              : n.e < -2
                ? { maximumSignificantDigits: 2 }
                : { maximumFractionDigits: suffix === "g" ? 3 : 2 }
          )}{" "}
        {suffix}
      </bdi>
    )
  }
  function field(key: keyof Inputs, suffix: string) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-end gap-1.5">
        <label className={label} htmlFor={id + key}>
          {m[key]}
          {suffix && (
            <>
              {" "}
              <bdi>({suffix})</bdi>
            </>
          )}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            dir="ltr"
            className="h-11 min-w-0 tabular-nums md:text-base"
            autoComplete="off"
            inputMode="decimal"
            placeholder={key === "density" ? local(densities.PLA) : undefined}
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {key === "job" && (
            <select
              className={select + " shrink-0"}
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option>g</option>
              <option>m</option>
            </select>
          )}
        </div>
        {error && (
          <p
            className="text-sm text-destructive"
            id={id + key + "error"}
            role="alert"
          >
            {key === "density"
              ? m.densityError.replace("{value}", local(densities.PLA))
              : m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={card}>
        {field("gross", "g")}
        {field("tare", "g")}
        <div className="grid min-w-0 gap-1.5">
          <label className={label} htmlFor={id + "material"}>
            {m.material}
          </label>
          <select
            id={id + "material"}
            className={select}
            value={material}
            onChange={(e) => setMaterial(e.target.value as Material)}
          >
            {Object.entries(densities).map(([name, d]) => (
              <option key={name} value={name} dir="ltr">
                {name} · {local(d)} g/cm³
              </option>
            ))}
            <option value="custom">{m.custom}</option>
          </select>
        </div>
        {material === "custom" && field("density", "g/cm³")}
        <div className="grid min-w-0 gap-1.5">
          <label className={label} htmlFor={id + "diameter"}>
            {m.diameter}
          </label>
          <select
            id={id + "diameter"}
            className={select}
            value={diameter}
            onChange={(e) => setDiameter(Number(e.target.value))}
          >
            {[1.75, 2.85, 3].map((n) => (
              <option key={n} value={n} dir="ltr">
                {local(n)} mm
              </option>
            ))}
          </select>
        </div>
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => {
            setInput(
              empty
                ? { ...initial, gross: "500", tare: "200", job: "325" }
                : initial
            )
            setUnit("g")
            setMaterial("PLA")
            setDiameter(1.75)
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className={card}>
        <div aria-live="polite" className="grid gap-2">
          <p className={label}>{m.remaining}</p>
          <p className="text-3xl font-semibold tabular-nums">
            {amount(grams, "g")}
          </p>
          {grams ? (
            <p className="flex flex-wrap justify-between gap-2 text-sm">
              {m.length}
              <strong>{amount(meters, "m")}</strong>
            </p>
          ) : (
            !errors.gross &&
            !errors.tare && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        <div className="border-t pt-4">{field("job", "")}</div>
        <div aria-live="polite" className="empty:hidden">
          {balance && (
            <p className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted p-3 font-medium">
              {balance.isZero() ? m.exact : balance.lt(0) ? m.short : m.extra}
              {!balance.isZero() && <strong>{amount(balance, unit)}</strong>}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
    </fieldset>
  )
}
