/// <reference lib="es2023.intl" />
import { useId, useState, useRef, useEffect } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, measurements, fields, type Unit } from "./core/fabric"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function CurtainCalculator({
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
  const [values, setValues] = useState(() => measurements(true))
  const [unit, setUnit] = useState<Unit>("cm")
  const empty = fields.every((k) => !values[k].text.trim())
  const { display, errors, result } = calculate(values, unit, lang)
  const [main, other] =
    unit === "cm" ? (["m", "yd"] as const) : (["yd", "m"] as const)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 5 })
    .format
  function format(n: Decimal) {
    return number(n.toFixed() as `${number}`)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.measurements}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              dir="ltr"
              className="h-10 rounded-lg border border-input bg-background px-2"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.currentTarget.value as Unit)}
            >
              <option>cm</option>
              <option>in</option>
            </select>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                setValues(measurements(empty))
                first.current?.focus()
                if (empty) queueMicrotask(() => first.current?.select())
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
            return (
              <div
                key={k}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]} <bdi dir="ltr">({k === "fullness" ? "×" : unit})</bdi>
                </label>
                <Input
                  id={id + k}
                  ref={k === "track" ? first : undefined}
                  value={display[k]}
                  autoComplete="off"
                  inputMode="decimal"
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      [k]: { text: e.target.value, unit },
                    })
                  }
                  aria-invalid={!!error}
                  aria-describedby={
                    error
                      ? id + k + "err"
                      : k === "width" || k === "repeat"
                        ? id + "hint"
                        : undefined
                  }
                />
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + k + "err"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel} aria-live="polite">
        <h2 className="font-semibold">{m.total}</h2>
        {result ? (
          <>
            <div className="flex flex-wrap items-baseline gap-3">
              <bdi dir="ltr" className="text-4xl font-semibold tabular-nums">
                {format(result[main])} {main}
              </bdi>
              <bdi dir="ltr" className="text-lg text-muted-foreground">
                {format(result[other])} {other}
              </bdi>
            </div>
            <dl className="grid gap-3">
              {(["flat", "pieces", "cut"] as const).map((k) => (
                <div key={k} className={bar + " border-t pt-3"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd className="font-semibold tabular-nums">
                    <bdi dir="ltr">
                      {format(result[k])}
                      {k !== "pieces" && " " + unit}
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p>{Object.keys(errors).length ? "—" : m.missing}</p>
        )}
        <p className="rounded-lg bg-muted p-3 text-sm leading-relaxed">
          {m.note}
        </p>
      </section>
    </div>
  )
}
