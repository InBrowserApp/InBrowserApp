import { useState, useId, useRef, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, purchase, charges, type Field } from "./core/buyout"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = {
  price: "",
  value: "",
  tax: "",
  fees: "",
  disposition: "",
  mileage: "",
  wear: "",
}
const example = {
  price: "18000",
  value: "19000",
  tax: "1260",
  fees: "240",
  disposition: "350",
  mileage: "450",
  wear: "100",
}
const rows = ["buyCash", "returnCash", "equity", "threshold"] as const
const panel =
  "@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function CarLeaseBuyoutCalculator({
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
  const [input, setInput] = useState(blank)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const explanation = result?.negative ? m.below : m.explain
  const copy = result
    ? [
        m.title,
        ...fields.map((k) => line(m[k], input[k].trim() || "0")),
        ...rows.map((k) => line(m[k], result[k])),
        line(m[result.outcome], result.amount),
        explanation,
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
      >
        <Label htmlFor={id + key} className="leading-snug hyphens-auto">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "price" ? first : undefined}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 text-base tabular-nums"
          placeholder={key === "price" || key === "value" ? undefined : "0"}
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.buy}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {purchase.map(field)}
        </div>
        <h2 className="border-t pt-4 font-semibold">{m.giveBack}</h2>
        <p className="text-sm text-muted-foreground">{m.only}</p>
        <div className="grid gap-x-3 gap-y-1.5 @sm:grid-cols-3">
          {charges.map(field)}
        </div>
      </fieldset>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.title}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-2 rounded-lg bg-muted p-4 text-center text-sm"
        >
          {result ? (
            <>
              <span>{m[result.outcome]}</span>
              <strong
                dir="ltr"
                className="text-[min(1.875rem,7cqi)] tabular-nums"
              >
                {result.amount}
              </strong>
            </>
          ) : Object.keys(errors).length ? (
            m.fix
          ) : (
            m.empty
          )}
        </div>
        {result && (
          <dl className="divide-y">
            {rows.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
              >
                <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                <dd dir="ltr" className="min-w-0 font-medium tabular-nums">
                  {result[k]}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {explanation}
        </p>
      </section>
    </div>
  )
}
