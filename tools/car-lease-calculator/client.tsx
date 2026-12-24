import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  extras,
  type Field,
  type Entries,
} from "./core/lease"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank: Entries = {
  price: "",
  residual: "",
  months: "",
  rateType: "factor",
  rate: "",
  down: "",
  fees: "",
  tax: "",
}
const summary = [
  "adjusted",
  "depreciation",
  "rent",
  "monthlyTax",
  "total",
  "effective",
] as const

export default function CarLeaseCalculator({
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
  const example: Entries = {
    price: "36000",
    residual: "21600",
    months: "36",
    rateType: "factor",
    rate: (0.0025).toLocaleString(lang, { maximumFractionDigits: 4 }),
    down: "1000",
    fees: "1000",
    tax: "8",
  }
  const [input, setInput] = useState(example)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        ...fields.map((k) =>
          line(m[k === "rate" ? input.rateType : k], input[k].trim() || "0")
        ),
        ...(["monthly", ...summary] as const).map((k) => line(m[k], result[k])),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className={
          "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5" +
          (key === "months" || key === "tax" ? " col-span-full" : "")
        }
      >
        <Label className="leading-snug hyphens-auto" htmlFor={id + key}>
          {m[key === "rate" ? input.rateType : key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "price" ? first : undefined}
          inputMode={key === "months" ? "numeric" : "decimal"}
          autoComplete="off"
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          placeholder={extras.some((k) => k === key) ? "0" : undefined}
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.currentTarget.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {error && (
          <p
            id={id + key + "error"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {field("price")}
          {field("residual")}
          {field("months")}
          <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
            <Label htmlFor={id + "type"}>{m.rateType}</Label>
            <select
              id={id + "type"}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2"
              value={input.rateType}
              onChange={(e) =>
                setInput({
                  ...input,
                  rateType: e.target.value as Entries["rateType"],
                  rate: "",
                })
              }
            >
              <option value="factor">{m.factor}</option>
              <option value="rate">{m.rate}</option>
            </select>
          </div>
          {field("rate")}
        </div>
        <h3 className="border-t pt-4 font-medium">{m.extras}</h3>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {extras.map(field)}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.monthly}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          {result ? (
            <div
              dir="ltr"
              className="min-w-0 rounded-lg bg-muted px-3 py-4 text-center text-[min(1.875rem,7.5cqi)] font-semibold tabular-nums"
            >
              <span className="sr-only">{m.monthly} </span>
              <bdi>{result.monthly}</bdi>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        {result && (
          <dl className="divide-y">
            {summary.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5"
              >
                <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                <dd dir="ltr" className="min-w-0 font-medium tabular-nums">
                  {result[k]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  )
}
