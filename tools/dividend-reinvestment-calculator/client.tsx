import { cn } from "@workspace/ui/lib/utils"
import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, periods, type Entries } from "./core/projection"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = [
  "reinvest",
  "cash",
  "difference",
  "initial",
  "endShares",
  "paid",
  "income",
] as const
const columns = ["year", "reinvest", "cash", "units", "payments"] as const
const cleared: Entries = {
  shares: "",
  price: "",
  dividend: "",
  frequency: "quarterly",
  priceGrowth: "",
  dividendGrowth: "",
  years: "",
}
const example: Entries = {
  shares: "100",
  price: "50",
  dividend: "2",
  frequency: "quarterly",
  priceGrowth: "3",
  dividendGrowth: "2",
  years: "10",
}

export default function DividendReinvestmentCalculator({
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
  const blank = fields.every((k) => k === "frequency" || !input[k].trim())
  const { errors, result, schedule, large } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        ...fields.map((k) =>
          line(
            m[k],
            k === "frequency" ? m[input.frequency] : input[k].trim() || "0"
          )
        ),
        ...rows.map((k) => line(m[k], result[k])),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-2.5 rounded-xl border bg-card p-4 sm:gap-y-4 sm:p-5"
      >
        <div className="col-span-full flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(blank ? example : cleared)
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = k === "frequency" ? undefined : errors[k]
          return (
            <div
              key={k}
              className={cn(
                "row-span-3 grid min-w-0 grid-rows-subgrid gap-y-1.5",
                (k === "dividend" || k === "frequency") &&
                  "col-span-full sm:col-span-1",
                k === "years" && "col-span-full"
              )}
            >
              <Label htmlFor={id + k} className="self-end leading-snug">
                {m[k]}
              </Label>

              {k === "frequency" ? (
                <select
                  id={id + k}
                  className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3"
                  value={input.frequency}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      frequency: e.target.value as Entries["frequency"],
                    })
                  }
                >
                  {(Object.keys(periods) as Entries["frequency"][]).map(
                    (key) => (
                      <option key={key} value={key}>
                        {m[key]}
                      </option>
                    )
                  )}
                </select>
              ) : (
                <Input
                  ref={k === "shares" ? first : undefined}
                  id={id + k}
                  dir="ltr"
                  inputMode={
                    k === "years"
                      ? "numeric"
                      : k === "priceGrowth" || k === "dividendGrowth"
                        ? "text"
                        : "decimal"
                  }
                  autoComplete="off"
                  className="h-11 tabular-nums md:text-base"
                  value={input[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "error" : undefined}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
              )}
              {error && (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="col-span-full text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="col-span-full flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <p className="sr-only" role="status">
          {result && line(m.difference, result.difference)}
        </p>
        {result ? (
          <dl className="divide-y tabular-nums">
            {rows.map((k, i) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-2 py-3"
              >
                <dt
                  className={
                    i < 3 ? "font-medium" : "text-sm text-muted-foreground"
                  }
                >
                  {m[k]}
                </dt>
                <dd
                  dir="ltr"
                  className={i < 3 ? "text-xl font-semibold" : "font-medium"}
                >
                  {result[k]}
                </dd>
              </div>
            ))}
          </dl>
        ) : large ? (
          <p role="alert" className="text-sm text-destructive">
            {m.large}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {Object.keys(errors).length ? "—" : m.empty}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <details
        hidden={!schedule}
        className="col-span-full min-w-0 rounded-xl border bg-card"
      >
        {schedule && (
          <>
            <summary className="cursor-pointer p-4 font-medium">
              {m.schedule}
            </summary>
            <div className="max-h-96 overflow-auto">
              <table
                className="w-full text-end text-sm tabular-nums"
                aria-label={m.schedule}
              >
                <thead className="sticky top-0 z-10 bg-muted">
                  <tr>
                    {columns.map((k) => (
                      <th
                        key={k}
                        scope="col"
                        className="bg-muted px-2 py-3 text-end font-medium [overflow-wrap:normal] first:sticky first:start-0 sm:px-4"
                      >
                        {m[k]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.year} className="border-t">
                      {columns.map((k) => (
                        <td
                          key={k}
                          className="px-2 py-2 whitespace-nowrap first:sticky first:start-0 first:bg-card sm:px-4"
                        >
                          <bdi dir="ltr">{row[k]}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </details>
    </div>
  )
}
