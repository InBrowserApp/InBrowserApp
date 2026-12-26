/// <reference lib="es2023.intl" />
import { useState, useEffect, useRef, useId } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, sample, type Field, type Basis } from "./core/batch"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
export default function CandleWaxCalculator({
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
  const [values, setValues] = useState(sample)
  const [basis, setBasis] = useState<Basis>("waxBasis")
  const empty = Object.values(values).every((v) => !v.trim())
  const { result, errors } = calculate(values, basis, lang)
  const weight = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
    .format
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  }).format
  function show(
    weights: Record<"wax" | "oil" | "total", Decimal>,
    key: keyof typeof weights
  ) {
    // Resolve half ties in favor of the oil so the displayed parts add up.
    const value =
      key === "wax"
        ? weights.total.toDecimalPlaces(3).minus(weights.oil.toDecimalPlaces(3))
        : weights[key].toDecimalPlaces(3)
    return value.isZero() && weights[key].gt(0)
      ? "< " + weight(0.001)
      : weight(value.toFixed() as `${number}`)
  }
  function field(key: Field) {
    return (
      <div className="grid min-w-0 content-start gap-1.5 sm:row-span-3 sm:grid-rows-subgrid">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          id={id + key}
          ref={key === "count" ? first : undefined}
          dir="ltr"
          inputMode={key === "count" ? "numeric" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          value={values[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!errors[key]}
          aria-describedby={
            errors[key]
              ? id + key + "err"
              : key === "fill"
                ? id + "hint"
                : undefined
          }
        />
        {errors[key] && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[`${key}Error`]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.batch}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setValues(empty ? sample : { count: "", fill: "", rate: "" })
              if (empty) setBasis("waxBasis")
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
          {field("count")}
          {field("fill")}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid gap-1.5">{field("rate")}</div>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{m.basis}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {(["waxBasis", "blendBasis"] as const).map((key) => (
              <Button
                key={key}
                variant={key === basis ? "outline" : "ghost"}
                aria-pressed={key === basis}
                className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
                onClick={() => setBasis(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </fieldset>
      </fieldset>
      <section className={panel}>
        <h2 id={id + "result"} className="font-semibold">
          {m.results}
        </h2>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4"
        >
          <table
            aria-labelledby={id + "result"}
            className="w-full table-fixed text-start text-sm tabular-nums"
          >
            <thead className="text-muted-foreground">
              <tr>
                <td />
                <th scope="col" className="py-2 text-end font-medium">
                  {m.each}
                </th>
                <th scope="col" className="py-2 text-end font-medium">
                  {m.all}
                </th>
              </tr>
            </thead>
            <tbody>
              {(["wax", "oil", "total"] as const).map((k) => (
                <tr key={k} className="border-t">
                  <th scope="row" className="py-3 text-start font-medium">
                    {m[k]}
                  </th>
                  {(["each", "all"] as const).map((col) => (
                    <td
                      key={col}
                      className="ps-2 text-end text-base font-semibold"
                    >
                      <bdi dir="ltr">{result ? show(result[col], k) : "—"}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {result && (
            <p className="flex flex-wrap justify-between gap-2 rounded-lg bg-muted p-3 text-sm">
              {basis === "waxBasis" ? m.ofBlend : m.ofWax}
              <strong>
                <bdi dir="ltr">
                  {result.equivalent.gt(0) && result.equivalent.lt("0.00005")
                    ? "< " + percent(0.0001)
                    : percent(result.equivalent.toFixed() as `${number}`)}
                </bdi>
              </strong>
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
