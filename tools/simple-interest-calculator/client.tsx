import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as TextInput } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, units, type Field, type Input } from "./core/interest"
import type english from "./messages/en.json"
export type Messages = typeof english

const example: Input = {
  principal: "10000",
  rate: "6",
  term: "18",
  unit: "months",
  basis: 365,
}
const selectClass =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm"

export default function SimpleInterestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  const blank = !(input.principal + input.rate + input.term).trim()
  const copy = result
    ? [
        m.interest + ": " + result.interest,
        m.total + ": " + result.total,
        result.formula,
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <TextInput
          id={id + key}
          className="h-11 tabular-nums md:text-base"
          ref={key === "principal" ? first : undefined}
          inputMode={
            key === "term" && input.unit === "days" ? "numeric" : "decimal"
          }
          dir="ltr"
          autoComplete="off"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "error"}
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
          <span className="font-medium">{m.details}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              setInput(
                blank
                  ? example
                  : { ...input, principal: "", rate: "", term: "" }
              )
              first.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {field("principal")}
        {field("rate")}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("term")}
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id + "unit"} className="leading-snug">
              {m.unit}
            </Label>
            <select
              className={selectClass}
              id={id + "unit"}
              value={input.unit}
              onChange={(e) =>
                setInput({
                  ...input,
                  unit: e.currentTarget.value as Input["unit"],
                })
              }
            >
              {units.map((unit) => (
                <option key={unit} value={unit}>
                  {m[unit]}
                </option>
              ))}
            </select>
          </div>
        </div>
        {input.unit === "days" && (
          <div className="grid gap-2">
            <Label htmlFor={id + "basis"}>{m.basis}</Label>
            <select
              className={selectClass}
              id={id + "basis"}
              value={input.basis}
              onChange={(e) =>
                setInput({
                  ...input,
                  basis: e.currentTarget.value === "365" ? 365 : 360,
                })
              }
            >
              {[365, 360].map((days) => (
                <option key={days} value={days}>
                  {days.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </div>
        )}
      </fieldset>
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <dl className="grid gap-5" aria-live="polite">
          <div className="grid gap-2">
            <dt className="font-medium">{m.interest}</dt>
            <dd className="text-3xl font-semibold tabular-nums">
              <bdi dir="ltr">{result?.interest ?? "—"}</bdi>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-sm text-muted-foreground">{m.total}</dt>
            <dd className="text-xl font-medium tabular-nums">
              <bdi dir="ltr">{result?.total ?? "—"}</bdi>
            </dd>
          </div>
        </dl>
        <p dir="ltr" className="rounded-lg bg-muted p-3 font-mono text-sm">
          {result?.formula ?? "I = P × (r / 100) × t"}
        </p>
        <p className="text-sm text-muted-foreground">{m.rounding}</p>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
        />
      </div>
    </div>
  )
}
