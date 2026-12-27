/// <reference lib="es2023.intl" />
import { useId, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser, BookOpen } from "@workspace/ui/icons"
import {
  calculate,
  examples,
  type Inputs,
  type Unit,
  type Basis,
  type Key,
} from "./core/shingles"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const grid =
  "grid min-w-0 grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid [&_label]:self-end"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function RoofShingleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("ft")
  const [method, setMethod] = useState<Basis>("perSquare")
  const basis = unit === "m" ? "perPack" : method
  function preset(u: Unit, blank = false) {
    const formatter = new Intl.NumberFormat(lang, { useGrouping: false })
    return Object.fromEntries(
      Object.entries(examples[u]).map(([k, n]) => [
        k,
        blank ? "" : formatter.format(n),
      ])
    ) as Inputs
  }
  const noRuns = { starter: "", starterPack: "", cap: "", capPack: "" }
  const [plans, setPlans] = useState(() => ({
    ft: { ...preset("ft"), ...noRuns },
    m: { ...preset("m"), ...noRuns },
  }))
  const input = plans[unit]
  const { result, errors, missing } = calculate(input, unit, basis, lang)
  const clear = Object.entries(input).some(
    ([key, value]) =>
      value && (key === basis || (key !== "perPack" && key !== "perSquare"))
  )
  const areaUnit = unit + "²"
  const rows: Array<[string, string]> = []
  if (result) {
    for (const key of ["field", "strips", "caps"] as const) {
      const value = result[key]
      if (value)
        rows.push([m[key], BigInt(value.toFixed()).toLocaleString(lang)])
    }
    const fmt = new Intl.NumberFormat(lang, { maximumSignificantDigits: 12 })
    for (const key of ["target", "squares"] as const) {
      const value = result[key]
      const rounded = value.toSignificantDigits(12)
      rows.push([
        m[key],
        (rounded.eq(value) ? "" : "≈ ") +
          fmt.format(rounded.toFixed() as `${number}`) +
          (key === "target" ? " " + areaUnit : ""),
      ])
    }
  }
  const copy = [
    m.order,
    ...rows.map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    ),
  ].join("\n")
  function field(
    key: Key,
    label: string,
    suffix = "",
    required = true,
    context = ""
  ) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {context && <span className="sr-only">{context} · </span>}
          {label}{" "}
          {suffix && (
            <bdi dir="ltr" className="text-muted-foreground">
              ({suffix})
            </bdi>
          )}
        </label>
        <Input
          name={key}
          id={id + key}
          dir="ltr"
          className="h-11 min-w-0 tabular-nums md:text-base"
          inputMode="decimal"
          required={required}
          autoComplete="off"
          value={input[key]}
          onChange={(e) =>
            setPlans({
              ...plans,
              [unit]: {
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.main}</h2>
          <Button
            size="sm"
            variant="outline"
            className={action}
            onClick={() => {
              setPlans({ ...plans, [unit]: preset(unit, clear) })
              document.getElementById(id + "area")?.focus()
            }}
          >
            {clear ? <Eraser /> : <BookOpen />}
            {clear ? m.clear : m.example}
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium">
            {m.units}
            <select
              dir="ltr"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="h-10 rounded-md border bg-background px-2 text-base dark:scheme-dark"
            >
              <option value="ft">ft / ft²</option>
              <option value="m">m / m²</option>
            </select>
          </label>
          <p className="min-w-32 flex-1 text-xs text-muted-foreground">
            {m.separate}
          </p>
        </div>
        <div className={grid}>
          {field("area", m.area, areaUnit)}
          {field("waste", m.waste)}
        </div>
        {unit === "ft" && (
          <fieldset className="flex min-w-0 flex-wrap gap-x-4 gap-y-2 text-sm">
            <legend className="mb-2 font-medium">{m.basis}</legend>
            {(["perSquare", "perPack"] as const).map((option) => (
              <label className="flex min-h-9 items-center gap-2" key={option}>
                <input
                  className="size-4 shrink-0 accent-foreground dark:scheme-dark"
                  type="radio"
                  name={id + "basis"}
                  value={option}
                  checked={basis === option}
                  onChange={() => setMethod(option)}
                />
                {m[option]}
              </label>
            ))}
          </fieldset>
        )}
        {field(basis, m[basis], basis === "perPack" ? areaUnit : "")}
        <div className="space-y-1 border-t pt-4">
          <h2 className="font-medium">{m.extras}</h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        {(["starter", "cap"] as const).map((key) => (
          <div className={grid} key={key}>
            {field(key, m[key], unit, false)}
            {field(`${key}Pack`, m.length, unit, !!input[key].trim(), m[key])}
          </div>
        ))}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.order}</h2>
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
        <div role="status">
          {result ? (
            <dl className="divide-y border-y">
              {rows.map(([key, value], i) => (
                <div key={key} className={bar + " py-3"}>
                  <dt className="text-sm text-muted-foreground">{key}</dt>
                  <dd
                    dir="ltr"
                    className={
                      "tabular-nums " +
                      (i < rows.length - 2
                        ? "text-xl font-semibold"
                        : "font-medium")
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">
                {missing ? m.missing : m.empty}
              </p>
            )
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
