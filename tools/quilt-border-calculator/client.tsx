import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, RotateCcw, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  example,
  fields,
  type Unit,
  type Input as Values,
} from "./plan"
import { Results, colors } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function QuiltBorderCalculator({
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
    in: example("in", lang),
    cm: example("cm", lang),
  }))
  const input = plans[unit]
  const { borders } = input
  const update = (patch: Partial<Values>) =>
    setPlans({ ...plans, [unit]: { ...input, ...patch } })
  const { errors, issue, result } = calculate(input, unit, lang)
  const number = new Intl.NumberFormat(lang).format
  function field(
    key: string,
    label: string,
    text: string,
    onChange: (s: string) => void
  ) {
    const error = errors[key]
    return (
      <>
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {label} <bdi>({unit})</bdi>
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          inputMode={unit === "in" ? "text" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          value={text}
          aria-invalid={error === "invalid"}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            onChange(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
          onFocus={(e) => e.currentTarget.select()}
        />
        {error && (
          <p
            id={id + key + "error"}
            role={error === "invalid" ? "alert" : "status"}
            className={
              error === "invalid"
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {m[error]}
          </p>
        )}
      </>
    )
  }
  function focus(i: number) {
    requestAnimationFrame(() => document.getElementById(id + i)?.focus())
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.center}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => update(example(unit, lang))}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Label htmlFor={id + "unit"}>{m.unit}</Label>
          <select
            id={id + "unit"}
            dir="ltr"
            aria-describedby={id + "units"}
            className="h-11 rounded-md border border-input bg-background px-3"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>in</option>
            <option>cm</option>
          </select>
        </div>
        <p id={id + "units"} className="text-sm text-muted-foreground">
          {m.units}
        </p>
        <p className="text-sm text-muted-foreground">{m.measure}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {fields.map((k) => (
            <div key={k} className="row-span-3 grid min-w-0 grid-rows-subgrid">
              {field(k, m[k], input[k], (s) => update({ [k]: s }))}
            </div>
          ))}
        </div>
        {issue && (
          <p role="alert" className="text-sm text-destructive">
            {m[issue]}
          </p>
        )}
        <fieldset className="flex min-w-0 flex-wrap gap-x-4">
          <legend className="text-sm font-medium">{m.order}</legend>
          {(["sides", "ends"] as const).map((first) => (
            <label
              key={first}
              className="flex min-h-11 items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name={id + "order"}
                className="size-4 shrink-0 accent-primary"
                checked={input.first === first}
                onChange={() => update({ first })}
              />
              {m[first]}
            </label>
          ))}
        </fieldset>
        <h2 className="border-t pt-3 font-medium">{m.borders}</h2>
        <p className="text-sm text-muted-foreground">{m.inside}</p>
        {borders.map((text, i) => (
          <div
            key={i}
            className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] gap-x-2 gap-y-1.5"
          >
            <span
              className="col-start-1 row-start-2 size-3 self-center rounded-sm"
              style={{ backgroundColor: colors[i] }}
            />
            <div className="col-start-2 row-span-3 row-start-1 grid min-w-0 grid-rows-subgrid">
              {field(String(i), m.border + " " + number(i + 1), text, (s) =>
                update({
                  borders: borders.map((value, j) => (j === i ? s : value)),
                })
              )}
            </div>
            <Button
              variant="ghost"
              className="col-start-3 row-start-2 size-11"
              aria-label={m.remove + " " + number(i + 1)}
              disabled={borders.length === 1}
              onClick={() => {
                update({ borders: borders.filter((_, index) => index !== i) })
                focus(Math.min(i, borders.length - 2))
              }}
            >
              <Trash2 />
            </Button>
          </div>
        ))}
        <Button
          variant="outline"
          className={action}
          disabled={borders.length === colors.length}
          onClick={() => {
            update({ borders: [...borders, ""] })
            focus(borders.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      {result && (
        <Results plan={result} lang={lang} m={m} unit={unit} ready={ready} />
      )}
    </div>
  )
}
