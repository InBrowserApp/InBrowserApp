import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  periods,
  type Field,
  type Period,
} from "./core/rent"
import type english from "./messages/en.json"

export type Messages = typeof english
const yields = ["gross", "net"] as const
const rows = [
  "scheduled",
  "loss",
  "collected",
  "expenses",
  "income",
  "cost",
] as const
export default function RentalYieldCalculator({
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
  const [period, setPeriod] = useState<Period>("monthly")
  const [input, setInput] = useState(blank)
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, period, lang)
  const copy = result
    ? [
        ...[...yields, ...rows].map((k) => m[k] + " — " + result[k]),
        m.basis,
      ].join("\n")
    : ""
  function field(key: Field) {
    const invalid = errors.has(key)
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "price" ? first : undefined}
          inputMode="decimal"
          dir="ltr"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          placeholder={key === "price" || key === "rent" ? undefined : "0"}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={invalid}
          aria-describedby={invalid ? id + key + "err" : undefined}
        />
        {invalid && (
          <p
            id={id + key + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {key === "vacancy"
              ? m.vacancyError
              : key === "price"
                ? m.priceError
                : m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.property}</h2>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              setPeriod("monthly")
              first.current?.focus()
            }}
          >
            {empty ? (
              <>
                <BookOpen />
                {m.example}
              </>
            ) : (
              <>
                <Eraser />
                {m.clear}
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.currency}</p>
        {field("price")}
        <div className="grid gap-3 sm:grid-cols-2 sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
          {field("rent")}
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id} className="leading-snug">
              {m.period}
            </Label>
            <select
              id={id}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
              value={period}
              onChange={(e) => setPeriod(e.target.value as Period)}
            >
              {(Object.keys(periods) as Period[]).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <h2 className="border-t pt-3 font-medium">{m.adjust}</h2>
        {field("fees")}
        {field("vacancy")}
        {field("expenses")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.summary}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}

            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div className="grid min-w-0 gap-4 tabular-nums">
          <dl
            aria-live="polite"
            aria-atomic="true"
            className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-3"
          >
            {yields.map((k) => (
              <div
                key={k}
                className="row-span-2 grid min-w-0 grid-rows-subgrid"
              >
                <dt className="text-sm">{m[k]}</dt>
                <dd className="text-2xl font-semibold">
                  <bdi dir="ltr">{result?.[k] ?? "—"}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          {result ? (
            <dl className="divide-y">
              {rows.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-baseline justify-between gap-1 py-2"
                >
                  <dt>{m[k]}</dt>
                  <dd className="ms-auto font-medium">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !errors.size && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.basis}</p>
      </section>
    </div>
  )
}
