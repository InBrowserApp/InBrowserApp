/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import type Decimal from "decimal.js"
import {
  calculate,
  examples,
  type Inputs,
  type Method,
  type Units,
} from "./core/seed"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function GrassSeedCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [units, setUnits] = useState<Units>("metric")
  const [method, setMethod] = useState<Method>("rate")
  const [defaults] = useState(() => {
    const formatter = new Intl.NumberFormat(lang, { useGrouping: false })
    const localize = (input: Inputs) =>
      Object.fromEntries(
        Object.entries(input).map(([key, value]) => [
          key,
          formatter.format(Number(value)),
        ])
      ) as Inputs
    return { metric: localize(examples.metric), us: localize(examples.us) }
  })
  const [values, setValues] = useState(defaults)
  const input = values[units]
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { invalid, result } = calculate(input, method, lang)
  const metric = units === "metric"
  const mass = metric ? "kg" : "lb"
  const area = metric ? "m²" : "ft²"
  const rate = metric ? "g/m²" : "lb / 1000 ft²"
  const formatter = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
  })
  const format = (value: Decimal) =>
    formatter.format(value.toFixed() as `${number}`)
  function weight(value: Decimal) {
    const rounded = value.toSignificantDigits(10)
    let prefix = ""
    if (!value.eq(rounded)) {
      prefix = "≈ "
      if (result && rounded.mod(result.bag).isZero()) {
        prefix = value.gt(rounded) ? "> " : "< "
      }
    }
    return prefix + format(rounded) + " " + mass
  }
  const rows = result
    ? ([
        ["total", weight(result.total)],
        ["bags", BigInt(result.bags.toFixed()).toLocaleString(lang)],
        ["fresh", weight(result.fresh)],
        ["over", weight(result.over)],
        ["left", weight(result.left)],
      ] as const)
    : []
  const copy = rows
    .map(
      ([key, value]) =>
        m[key] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")

  function field(
    key: keyof Inputs,
    label: string,
    unit: string,
    required: boolean
  ) {
    const error = id + key + "Error"
    return (
      <div className="grid min-w-0 gap-2">
        <Label
          className="flex-wrap justify-between leading-snug"
          htmlFor={id + key}
        >
          {label}
          <bdi dir="ltr" className="text-muted-foreground">
            {unit}
          </bdi>
        </Label>
        <Input
          name={key}
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          inputMode="decimal"
          required={required}
          autoComplete="off"
          value={input[key]}
          onChange={(e) =>
            setValues({
              ...values,
              [units]: {
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
          aria-invalid={invalid[key]}
          aria-describedby={invalid[key] ? error : undefined}
        />
        {invalid[key] && (
          <p role="alert" id={error} className="text-sm text-destructive">
            {m.positive}
          </p>
        )}
      </div>
    )
  }
  const select =
    "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.title}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => setValues({ ...values, [units]: defaults[units] })}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.units}
            <select
              className={select}
              dir="ltr"
              value={units}
              onChange={(e) => setUnits(e.target.value as Units)}
            >
              <option value="metric">m² · kg</option>
              <option value="us">ft² · lb</option>
            </select>
          </label>
          {field("bag", m.bag, mass, true)}
        </div>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.method}
          <select
            className={select}
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
          >
            <option value="rate">{m.rate}</option>
            <option value="coverage">{m.coverage}</option>
          </select>
        </label>
        {(["fresh", "over"] as const).map((job) => (
          <fieldset key={job} className="min-w-0 border-t pt-2">
            <legend className="pe-2 font-medium">{m[job]}</legend>
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              {field(job, m.area, area, false)}
              {method === "rate"
                ? field(`${job}Rate`, m.rate, rate, !!input[job].trim())
                : field(`${job}Cover`, m.coverage, area, !!input[job].trim())}
            </div>
          </fieldset>
        ))}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel} hidden={Object.values(invalid).some(Boolean)}>
        <div className={bar}>
          <h2 className="font-medium">{m.total}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="tabular-nums">
          {rows[0] ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{rows[0][1]}</bdi>
              </strong>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd
                      dir="ltr"
                      className={
                        key === "bags" ? "text-lg font-semibold" : "font-medium"
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
