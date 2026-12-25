import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, methods, type Method, type Field } from "./core/inflation"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  amount: "1000",
  rate: "3",
  years: "2",
  start: "100",
  end: "125",
}
const blank = { amount: "", rate: "", years: "", start: "", end: "" }
const outputs = ["cost", "power", "change"] as const

export default function InflationCalculator({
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
  const [method, setMethod] = useState<Method>("annual")
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, method, lang)
  const empty =
    !input.amount.trim() && methods[method].every((key) => !input[key].trim())
  function field(key: Field) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "amount" ? first : undefined}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          inputMode={
            key === "years" ? "numeric" : key === "rate" ? "text" : "decimal"
          }
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "-error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "-error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span id={id} className="font-medium">
            {m.method}
          </span>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              const values = empty ? example : blank
              const [left, right] = methods[method]
              setInput({
                ...input,
                amount: values.amount,
                [left]: values[left],
                [right]: values[right],
              })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id}
          className="grid grid-cols-2 gap-1 rounded-xl border bg-muted/50 p-1"
        >
          {(["annual", "index"] as const).map((key) => (
            <Button
              key={key}
              variant={key === method ? "outline" : "ghost"}
              className="h-auto min-h-11 whitespace-normal"
              aria-pressed={key === method}
              onClick={() => setMethod(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {field("amount")}
        <div className="grid gap-3 sm:grid-cols-2 sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
          {methods[method].map(field)}
        </div>
        <p className="text-sm text-muted-foreground">
          {method === "annual" ? m.annualHint : m.indexHint}
        </p>
      </fieldset>
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div role="status" className="grid gap-4 tabular-nums">
          {result ? (
            outputs.map((key) => (
              <div
                key={key}
                className="grid justify-items-start gap-1 border-t pt-4 first:border-0 first:pt-0"
              >
                <span className="text-sm text-muted-foreground">{m[key]}</span>
                <bdi
                  dir="ltr"
                  className={
                    key === "cost"
                      ? "text-3xl font-semibold"
                      : "text-xl font-medium"
                  }
                >
                  {result[key]}
                </bdi>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            disabled={!ready}
            value={outputs.map((key) => m[key] + ": " + result[key]).join("\n")}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 justify-self-start whitespace-normal"
          />
        )}
      </div>
    </div>
  )
}
