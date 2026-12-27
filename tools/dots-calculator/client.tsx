import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  type Inputs,
  lifts,
  type Method,
  type Formula,
  type Unit,
} from "./core/dots"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"

export default function DotsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [units, setUnits] = useState<Unit>("kg")
  const [method, setMethod] = useState<Method>("total")
  const [formula, setFormula] = useState<Formula>("men")
  const [defaults] = useState(() => {
    const n = new Intl.NumberFormat(lang, { useGrouping: false }).format
    return {
      kg: {
        body: n(83),
        total: n(600),
        squat: n(210),
        bench: n(140),
        deadlift: n(250),
        target: n(400),
      },
      lb: {
        body: n(180),
        total: n(1300),
        squat: n(450),
        bench: n(300),
        deadlift: n(550),
        target: n(400),
      },
    }
  })
  const [values, setValues] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const input = values[units]
  const { result, invalid } = calculate(input, method, formula, units, lang)
  const reverse = method === "target"
  const heading = reverse ? "required" : "score"
  const weight = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 2 }) + " " + units
  const rows: { key: keyof Messages; value: string }[] = result
    ? [
        {
          key: heading,
          value: reverse
            ? weight(result.total)
            : result.score.toLocaleString(lang, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
        },
        {
          key: reverse ? "target" : "total",
          value: reverse
            ? result.score.toLocaleString(lang)
            : weight(result.total),
        },
        { key: "body", value: weight(result.body) },
        { key: "formula", value: m[formula] },
        {
          key: "factor",
          value: result.factor.toLocaleString(lang, {
            maximumFractionDigits: 8,
          }),
        },
      ]
    : []
  const copy = rows
    .map(
      ({ key, value }) =>
        m[key] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")

  function field(key: keyof Inputs) {
    const error = id + key + "Error"
    return (
      <div key={key} className="grid min-w-0 content-start gap-2">
        <Label
          htmlFor={id + key}
          className="flex-wrap justify-between leading-snug"
        >
          {m[key]}
          {key !== "target" && (
            <bdi dir="ltr" className="text-muted-foreground">
              {units}
            </bdi>
          )}
        </Label>
        <Input
          id={id + key}
          name={key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          required
          value={input[key]}
          onChange={(e) =>
            setValues({
              ...values,
              [units]: { ...input, [key]: e.target.value },
            })
          }
          aria-invalid={!!invalid[key]}
          aria-describedby={invalid[key] ? error : undefined}
        />
        {invalid[key] && (
          <p id={error} role="alert" className="text-sm text-destructive">
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => setValues({ ...values, [units]: defaults[units] })}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.formula}
            <select
              className={select}
              value={formula}
              onChange={(e) => setFormula(e.target.value as Formula)}
            >
              <option value="men">{m.men}</option>
              <option value="women">{m.women}</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.unit}
            <select
              className={select}
              value={units}
              dir="ltr"
              onChange={(e) => setUnits(e.target.value as Unit)}
            >
              <option>kg</option>
              <option>lb</option>
            </select>
          </label>
          {field("body")}
          <label className="grid min-w-0 content-start gap-2 text-sm font-medium">
            {m.method}
            <select
              className={select}
              value={method}
              onChange={(e) => setMethod(e.target.value as Method)}
            >
              <option value="total">{m.total}</option>
              <option value="lifts">{m.lifts}</option>
              <option value="target">{m.target}</option>
            </select>
          </label>
          <div className="grid min-w-0 gap-3 sm:col-span-2 sm:grid-cols-3">
            {method === "lifts" ? (
              lifts.map(field)
            ) : (
              <div className="sm:col-span-3">{field(method)}</div>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">DOTS</h2>
          <ToolCopyButton
            key={copy}
            disabled={!ready}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <dl role="status" className="divide-y tabular-nums">
          {rows.map(({ key, value }, index) => (
            <div
              key={key}
              className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
            >
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd
                dir="auto"
                className={
                  index === 0 ? "text-2xl font-semibold" : "font-medium"
                }
              >
                {value}
              </dd>
            </div>
          ))}
          {!result && (
            <div>
              <dt>{m[heading]}</dt>
              <dd>—</dd>
            </div>
          )}
        </dl>
        {result?.bound && (
          <p role="status" className="text-sm">
            {m.adjusted.replace(
              "{weight}",
              result.bound.toLocaleString(lang) + " kg"
            )}
          </p>
        )}
        {result && reverse && (
          <p className="text-sm text-muted-foreground">
            {m.round.replace("{unit}", units)}
          </p>
        )}
      </section>
    </div>
  )
}
