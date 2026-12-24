/// <reference lib="es2023.intl" />
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields } from "./core/withdrawal"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { balance: "100000", rate: "4", payment: "1000", increase: "2" }
const blank = { balance: "", rate: "", payment: "", increase: "" }
const columns = ["earned", "withdrawn", "closing"] as const
function duration(months: number, lang: string) {
  const unit = (unit: string, n: number) =>
    new Intl.NumberFormat(lang, {
      style: "unit",
      unit,
      unitDisplay: "long",
    }).format(n)
  const parts = []
  if (months >= 12) parts.push(unit("year", Math.floor(months / 12)))
  if (!months || months % 12) parts.push(unit("month", months % 12))
  return new Intl.ListFormat(lang, { type: "unit" }).format(parts)
}

export default function SavingsWithdrawalCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (v: bigint) => currency.format(`${v}e-2` as `${number}`)
  const integer = new Intl.NumberFormat(lang)
  const time = result ? duration(result.full, lang) : ""
  const amounts = (
    ["partial", "final", "interest", "total", "remaining"] as const
  ).filter((k) => (k !== "partial" && k !== "final") || result?.[k])
  const copyText = result
    ? [
        m.full + " — " + time,
        ...(result.remaining ? [m.horizon] : []),
        ...amounts.map((k) => m[k] + " — " + money(result[k])),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.plan}</h2>
          <Button
            size="sm"
            variant="ghost"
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
        {fields.map((k) => {
          const error = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Input
                ref={k === "balance" ? first : undefined}
                id={id + k}
                dir="ltr"
                value={input[k]}
                autoComplete="off"
                inputMode="decimal"
                placeholder={k === "increase" ? "0" : undefined}
                className="h-11 tabular-nums md:text-base"
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.currentTarget.value.replace(
                      /\p{Bidi_Control}/gu,
                      ""
                    ),
                  })
                }
                aria-invalid={!!error}
                aria-describedby={error ? id + k + "error" : undefined}
              />
              {error && (
                <p
                  id={id + k + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copyText}
            value={copyText}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="min-w-0">
          {result ? (
            <div className="grid min-w-0 gap-1 rounded-lg bg-muted p-4">
              <span className="text-sm text-muted-foreground">{m.full}</span>
              <strong className="text-2xl tabular-nums">{time}</strong>
              {result.remaining > 0n && (
                <p className="mt-1 text-sm">{m.horizon}</p>
              )}
            </div>
          ) : (
            Object.keys(errors).length === 0 && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        {result && (
          <>
            <dl className="min-w-0 divide-y">
              {amounts.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
                >
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd className="font-semibold tabular-nums">
                    <bdi dir="ltr">{money(result[k])}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <details className="min-w-0 border-t">
              <summary className="cursor-pointer py-3 text-sm font-medium">
                {m.schedule}
              </summary>
              <Table className="text-xs [overflow-wrap:normal] tabular-nums sm:text-sm">
                <TableCaption className="sr-only">{m.schedule}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead
                      scope="col"
                      className="text-start whitespace-nowrap"
                    >
                      {m.year}
                    </TableHead>
                    {columns.map((k) => (
                      <TableHead
                        key={k}
                        scope="col"
                        className="text-end whitespace-normal"
                      >
                        {m[k]}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.years.map((row) => (
                    <TableRow key={row.year}>
                      <TableHead scope="row" className="text-start">
                        {integer.format(row.year)}
                      </TableHead>
                      {columns.map((k) => (
                        <TableCell key={k} className="text-end">
                          <bdi dir="ltr">{money(row[k])}</bdi>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </details>
          </>
        )}
      </section>
    </div>
  )
}
