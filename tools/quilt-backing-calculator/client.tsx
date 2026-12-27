import { useEffect, useId, useState } from "react"
import { Plan } from "./plan"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  sample,
  type Input as Values,
  type Unit,
} from "./backing"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function QuiltBackingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("in")
  const [plans, setPlans] = useState(() => ({
    in: sample("in", lang),
    cm: sample("cm", lang),
  }))
  const example = sample(unit, lang)
  const input = plans[unit]
  const update = (next: Values) => setPlans({ ...plans, [unit]: next })
  const { result, errors } = calculate(input, unit, lang)
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-2 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="col-span-2 mb-2 flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "unit"}>{m.unit}</Label>
          <select
            dir="ltr"
            id={id + "unit"}
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
            aria-describedby={id + "units"}
            className="h-11 rounded-md border border-input bg-background px-3"
          >
            <option>in</option>
            <option>cm</option>
          </select>
        </div>
        <p
          id={id + "units"}
          className="col-span-2 text-sm text-muted-foreground"
        >
          {m.units}
        </p>
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div
              key={key}
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid " +
                (key === "fabric" ? "col-span-2" : "")
              }
            >
              <Label className="block self-end leading-snug" htmlFor={id + key}>
                {m[key]} <bdi>({unit})</bdi>
              </Label>
              <Input
                name={key}
                dir="ltr"
                id={id + key}
                inputMode="decimal"
                autoComplete="off"
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[key]}
                placeholder={example[key]}
                aria-invalid={!!error && error !== "missing"}
                aria-describedby={error ? id + key + "error" : undefined}
                onChange={(e) => update({ ...input, [key]: e.target.value })}
              />
              {error && (
                <p
                  role={error === "missing" ? "status" : "alert"}
                  id={id + key + "error"}
                  className={
                    error === "missing"
                      ? "text-sm text-muted-foreground"
                      : "text-sm text-destructive"
                  }
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="col-span-2 text-sm text-muted-foreground">{m.hint}</p>
        <div className="col-span-2 mt-2 flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              update({ ...example, width: "", length: "" })
              document.getElementById(id + "width")!.focus()
            }}
          >
            {m.reset}
          </Button>
        </div>
      </fieldset>
      {result && (
        <div className="grid min-w-0 gap-3">
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-2"
          >
            <p className="flex flex-wrap items-center gap-2 text-sm">
              {m.target}
              <strong className="text-lg font-semibold tabular-nums">
                <bdi dir="ltr">
                  {fmt(result.targetWidth / 1000) +
                    " × " +
                    fmt(result.targetLength / 1000) +
                    " " +
                    unit}
                </bdi>
              </strong>
            </p>
            {result.vertical.total !== undefined &&
              result.vertical.total === result.horizontal.total && (
                <p className="text-sm text-muted-foreground">{m.same}</p>
              )}
          </div>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            {(["vertical", "horizontal"] as const).map((direction) => (
              <Plan
                key={direction}
                backing={result}
                direction={direction}
                m={m}
                lang={lang}
                unit={unit}
              />
            ))}
          </div>
          {(!result.vertical.error || !result.horizontal.error) && (
            <p className="text-sm text-muted-foreground">
              {m.diagram} {m.note}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
