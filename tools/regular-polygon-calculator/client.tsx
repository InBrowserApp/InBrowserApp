import { useState, useRef, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { fields, read, angles, calculate, type Field } from "./core/polygon"
import Diagram from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { sides: "6", field: "side" as Field, value: "10", unit: "cm" }
const symbols = {
  side: "s",
  area: "A",
  perimeter: "P",
  radius: "R",
  inradius: "r",
}
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const fieldClass = "grid min-w-0 gap-2 text-sm font-medium"
const select =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 font-normal"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const angleKeys = ["interior", "exterior", "miter"] as const
export default function RegularPolygonCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState(example)
  const { sides, field, value, unit } = form
  const n = read(sides, lang, true)
  const measurement = read(value, lang)
  const result = n && measurement && calculate(n, field, measurement)
  const invalidSides = !n && !!sides.trim()
  const invalid = !measurement && !!value.trim()
  const blank = !value.trim()
  const number = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  }).format
  const unitFor = (key: Field) => unit && unit + (key === "area" ? "²" : "")
  const degrees = n && angles(n)
  const rows = [
    ...fields.map((key) => ({
      key,
      symbol: symbols[key],
      text: result
        ? number(result[key]) + (unit ? " " + unitFor(key) : "")
        : "—",
    })),
    ...angleKeys.map((key) => ({
      key,
      symbol: "",
      text: degrees ? number(degrees[key]) + "°" : "—",
    })),
  ]
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy =
    n &&
    result &&
    [
      m.sides + " · " + number(n),
      ...rows.map(({ key, text }) => m[key] + " · " + isolate(text)),
    ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + "sides"} className="font-medium">
            {m.sides}
          </label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setForm(blank ? example : { ...form, value: "" })
              ref.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <Input
          id={id + "sides"}
          inputMode="numeric"
          dir="ltr"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={sides}
          onChange={(e) => setForm({ ...form, sides: e.target.value })}
          aria-invalid={invalidSides}
          aria-describedby={invalidSides ? id + "count" : undefined}
        />
        {invalidSides && (
          <p
            className="text-sm text-destructive"
            role="alert"
            id={id + "count"}
          >
            {m.invalidSides}
          </p>
        )}
        <label className={fieldClass}>
          {m.known}
          <select
            className={select}
            value={field}
            onChange={(e) =>
              setForm({ ...form, field: e.target.value as Field })
            }
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.75rem),1fr))] gap-3">
          <label className={fieldClass + " row-span-2 grid-rows-subgrid"}>
            <span>
              {m[field]}{" "}
              <bdi dir="ltr">
                ({symbols[field]}
                {unit ? ", " + unitFor(field) : ""})
              </bdi>
            </span>
            <Input
              ref={ref}
              inputMode="decimal"
              autoComplete="off"
              dir="ltr"
              className="h-11 tabular-nums md:text-base"
              value={value}
              onChange={(e) => setForm({ ...form, value: e.target.value })}
              aria-invalid={invalid}
              aria-describedby={invalid ? id + "error" : undefined}
            />
          </label>
          <label className={fieldClass + " row-span-2 grid-rows-subgrid"}>
            {m.unit}
            <select
              className={select}
              value={unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
            >
              <option value="">{m.none}</option>
              {["mm", "cm", "m", "km", "in", "ft", "yd", "mi"].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
        </div>
        {invalid && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        {n && <Diagram n={n} label={m.diagram} />}
      </section>
      <section className={panel}>
        <h2 className="font-medium">{m.results}</h2>
        <div role="status">
          <dl className="grid divide-y">
            {rows.map(({ key, text, symbol }) => (
              <div
                key={key}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3"
              >
                <dt>
                  {m[key]}{" "}
                  {symbol && (
                    <bdi dir="ltr" className="text-muted-foreground">
                      ({symbol})
                    </bdi>
                  )}
                </dt>
                <dd
                  className={
                    key === field ? "text-muted-foreground" : "font-medium"
                  }
                >
                  <bdi className="tabular-nums" dir="ltr">
                    {text}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm text-muted-foreground">{m.rounding}</p>
        {copy && (
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
