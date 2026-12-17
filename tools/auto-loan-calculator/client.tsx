import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, required, optional, type Field } from "./core/auto"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  price: "30000",
  down: "3000",
  rate: "6",
  months: "60",
  fees: "1500",
  trade: "8000",
  payoff: "10000",
}
const blank = {
  price: "",
  down: "",
  rate: "",
  months: "",
  fees: "",
  trade: "",
  payoff: "",
}
const summary = ["equity", "loan", "last", "interest", "total"] as const

export default function AutoLoanCalculator({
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
  const [input, setInput] = useState(example)
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, result, rollover, cash } = calculate(input, lang)
  const copy = result
    ? (["monthly", ...summary] as const)
        .map((key) => m[key] + " — " + result[key])
        .join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className={
          "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5" +
          (key === "fees" ? " col-span-full" : "")
        }
      >
        <Label className="leading-snug hyphens-auto" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "price" ? first : undefined}
          inputMode={key === "months" ? "numeric" : "decimal"}
          autoComplete="off"
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          placeholder={
            key === "down" ||
            key === "trade" ||
            key === "fees" ||
            key === "payoff"
              ? "0"
              : undefined
          }
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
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
  function rows(keys: readonly (keyof NonNullable<typeof result>)[]) {
    return (
      <dl className="divide-y">
        {keys.map((k) => (
          <div
            key={k}
            className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5"
          >
            <dt className="text-sm text-muted-foreground">{m[k]}</dt>
            <dd dir="ltr" className="min-w-0 font-medium tabular-nums">
              {result?.[k]}
            </dd>
          </div>
        ))}
      </dl>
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
          {required.map(field)}
        </div>
        <h3 className="border-t pt-4 font-medium">{m.costs}</h3>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {optional.map(field)}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.monthly}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-3">
          {result ? (
            <>
              <div
                dir="ltr"
                className="min-w-0 rounded-lg bg-muted px-3 py-4 text-center text-[min(1.875rem,7.5cqi)] font-semibold tabular-nums"
              >
                {result.monthly}
              </div>
              {rows(summary)}
              {(cash || rollover) && (
                <p className="text-sm text-muted-foreground">
                  {cash ? m.cash : m.rollover}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
