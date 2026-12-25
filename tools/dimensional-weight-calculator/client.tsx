import { useId, useState } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, fields, type Inputs } from "./core/weight"
import type english from "./messages/en.json"

export type Messages = typeof english
const examples = {
  cm: { length: "50", width: "40", height: "30", divisor: "5000", actual: "8" },
  in: { length: "20", width: "14", height: "10", divisor: "139", actual: "16" },
}
type Unit = keyof typeof examples
const empty = { length: "", width: "", height: "", actual: "" }

function format(value: Decimal, lang: string) {
  const scientific = value.e < -3 || value.e >= 9
  const rounded = scientific
    ? value.toSignificantDigits(6)
    : value.toDecimalPlaces(4)
  const prefix = value.eq(rounded) ? "" : "≈ "
  const number = rounded.toNumber()
  if (!rounded.eq(number)) return prefix + rounded.toExponential()
  return (
    prefix +
    number.toLocaleString(
      lang,
      scientific
        ? { notation: "scientific", maximumSignificantDigits: 6 }
        : { maximumFractionDigits: 4 }
    )
  )
}

export default function DimensionalWeightCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [unit, setUnit] = useState<Unit>("cm")
  const [entries, setEntries] = useState({
    cm: { ...empty, divisor: examples.cm.divisor },
    in: { ...empty, divisor: examples.in.divisor },
  })
  const current = entries[unit]
  const mass = unit === "cm" ? "kg" : "lb"
  const { errors, dim, chargeable, basis } = calculate(current, lang)
  function update(next: Inputs) {
    setEntries({ ...entries, [unit]: next })
  }
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={m.units}
            className="flex gap-1 rounded-lg bg-muted p-1"
            dir="ltr"
          >
            {(["cm", "in"] as const).map((u) => (
              <Button
                key={u}
                type="button"
                aria-pressed={unit === u}
                variant={unit === u ? "default" : "ghost"}
                onClick={() => setUnit(u)}
              >
                {u === "cm" ? "cm / kg" : "in / lb"}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => update(examples[unit])}
            >
              {m.example}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => update({ ...empty, divisor: current.divisor })}
            >
              {m.clear}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-6 gap-3">
          {fields.map((key) => {
            const invalid = errors.has(key)
            const fieldId = id + key
            const suffix =
              key === "actual"
                ? mass
                : key === "divisor"
                  ? unit + "³/" + mass
                  : unit
            return (
              <div
                key={key}
                className={
                  "row-span-2 grid min-w-0 grid-rows-subgrid gap-2 " +
                  (key === "actual" || key === "divisor"
                    ? "col-span-3"
                    : "col-span-2")
                }
              >
                <div className="flex flex-wrap items-baseline gap-x-1 self-end wrap-anywhere">
                  <Label htmlFor={fieldId}>{m[key]}</Label>
                  <bdi
                    id={fieldId + "-unit"}
                    dir="ltr"
                    className="text-xs text-muted-foreground"
                  >
                    ({suffix})
                  </bdi>
                </div>
                <div className="grid content-start gap-1">
                  <Input
                    dir="ltr"
                    id={fieldId}
                    inputMode="decimal"
                    value={current[key]}
                    placeholder={examples[unit][key]}
                    aria-invalid={invalid}
                    aria-describedby={
                      fieldId +
                      "-unit" +
                      (invalid ? " " + fieldId + "-error" : "")
                    }
                    className="h-11"
                    onChange={(e) =>
                      update({ ...current, [key]: e.currentTarget.value })
                    }
                  />
                  {invalid && (
                    <p
                      id={fieldId + "-error"}
                      className="text-sm wrap-anywhere text-destructive"
                    >
                      {m.invalid}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="grid min-w-0 gap-3 rounded-xl border bg-muted/25 p-4 wrap-anywhere sm:p-6"
      >
        <p className="text-sm font-medium">{m.dim}</p>
        <p className="font-heading text-4xl font-semibold tabular-nums">
          <bdi dir="ltr">{dim ? format(dim, lang) + " " + mass : "—"}</bdi>
        </p>
        {chargeable && basis ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-3">
              <span className="text-sm font-medium">{m.chargeable}</span>
              <bdi dir="ltr" className="text-xl font-semibold tabular-nums">
                {format(chargeable, lang)} {mass}
              </bdi>
            </div>
            <p className="text-sm">{m[basis]}</p>
            <p className="text-sm text-muted-foreground">{m.rounding}</p>
          </>
        ) : (
          !errors.size && (
            <p className="text-sm text-muted-foreground">
              {dim ? m.compare : m.prompt}
            </p>
          )
        )}
      </div>
    </div>
  )
}
