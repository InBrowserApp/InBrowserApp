import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  fields,
  type Unit,
  type Input as Values,
} from "./plan"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function QuiltSashingCalculator({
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
  const update = (patch: Partial<Values>) =>
    setPlans({ ...plans, [unit]: { ...input, ...patch } })
  const { errors, issue, result } = calculate(input, unit, lang)
  function field(key: (typeof fields)[number]) {
    const count = key === "columns" || key === "rows"
    const error = errors[key]
    return (
      <>
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {m[key]} {!count && <bdi>({unit})</bdi>}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          inputMode={count ? "numeric" : unit === "in" ? "text" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          aria-invalid={!!error && error !== "missing"}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            update({ [key]: e.target.value.replace(/\p{Bidi_Control}/gu, "") })
          }
          onFocus={(e) => e.currentTarget.select()}
        />
        {error && (
          <p
            id={id + key + "error"}
            role={error !== "missing" ? "alert" : "status"}
            className={
              error !== "missing"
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
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.layout}</h2>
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
              {field(k)}
            </div>
          ))}
        </div>
        <div className="grid min-w-0 gap-1 border-t pt-2">
          {(["frame", "stones"] as const).map((key) => (
            <Label key={key} className="min-h-11 cursor-pointer leading-snug">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-primary"
                checked={input[key]}
                onChange={(e) => update({ [key]: e.currentTarget.checked })}
              />
              {m[key]}
            </Label>
          ))}
          <p className="text-sm text-muted-foreground">{m.plain}</p>
        </div>
        {issue && (
          <p role="alert" className="text-sm text-destructive">
            {m[issue]}
          </p>
        )}
      </fieldset>
      {result && (
        <Results plan={result} lang={lang} m={m} unit={unit} ready={ready} />
      )}
    </div>
  )
}
