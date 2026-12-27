import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, type Field, type InputValues } from "./comparison"
import { Results } from "./results"
import type english from "./messages/en.json"
export type Messages = typeof english

const empty: InputValues = {
  rent: "",
  stay: "",
  price: "",
  down: "",
  rate: "",
  term: "",
  other: "",
  buyFee: "",
  sellFee: "",
  rentGrowth: "",
  otherGrowth: "",
  growth: "",
  return: "",
}
const row = "grid grid-cols-2 gap-x-3 gap-y-1.5"
const hint = "text-sm text-muted-foreground"

export default function RentVsBuyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const blank = Object.values(input).every((v) => !v.trim())
  const { errors, cash, result } = calculate(input, lang)
  function field(k: Field, optional = false) {
    // Some mobile decimal keyboards omit the minus sign.
    const signed = ["rentGrowth", "otherGrowth", "growth", "return"].includes(k)
    const error = errors[k]
    const help = error ? m[error] : k === "other" ? m.otherHint : undefined
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={id + k} className="self-end text-sm font-medium">
          {m[k]}
        </label>
        <div className="grid content-start gap-1.5">
          <Input
            ref={k === "rent" ? first : undefined}
            id={id + k}
            className="h-11 min-w-0 tabular-nums md:text-base"
            inputMode={
              signed
                ? "text"
                : k === "term" || k === "stay"
                  ? "numeric"
                  : "decimal"
            }
            dir="ltr"
            autoComplete="off"
            placeholder={optional ? "0" : undefined}
            aria-invalid={!!error}
            aria-describedby={help ? id + k + "help" : undefined}
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            onFocus={(e) => e.currentTarget.select()}
          />
          {help && (
            <p
              className={error ? "text-sm text-destructive" : hint}
              role={error ? "alert" : undefined}
              id={id + k + "help"}
            >
              {help}
            </p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 wrap-anywhere lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <fieldset
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
        disabled={!ready}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.inputs}</h2>
          <Button
            className="h-auto min-h-10 max-w-full whitespace-normal"
            variant="ghost"
            onClick={() => {
              setInput(blank ? example : empty)
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <p className={hint}>{m.hint}</p>
        <div className={row}>
          {field("rent")}
          {field("stay")}
        </div>
        <div className={row}>
          {field("price")}
          {field("down", true)}
        </div>
        {cash ? (
          <p className="text-sm font-medium">{m.cash}</p>
        ) : (
          <div className={row}>
            {field("rate")}
            {field("term")}
          </div>
        )}
        {field("other", true)}
        <h3 className="border-t pt-4 font-medium">{m.assumptions}</h3>
        <div className={row}>
          {field("buyFee", true)}
          {field("sellFee", true)}
        </div>
        <div className={row}>
          {field("rentGrowth", true)}
          {field("otherGrowth", true)}
        </div>
        <div className={row}>
          {field("growth", true)}
          {field("return", true)}
        </div>
      </fieldset>
      {result ? (
        <Results {...{ lang, m, input, cash, result }} />
      ) : (
        !Object.keys(errors).length && (
          <p className="rounded-xl border bg-muted/30 p-5 text-sm text-muted-foreground">
            {m.missing}
          </p>
        )
      )}
    </div>
  )
}
