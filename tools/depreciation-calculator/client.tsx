import { useState, useRef, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, methods, fields, type Method } from "./core/asset"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { cost: "12000", residual: "2000", years: "5" }
const blank = { cost: "", residual: "", years: "" }
export default function DepreciationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [method, setMethod] = useState<Method>("straight")
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, method, lang)
  const number = new Intl.NumberFormat(lang)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (cents: bigint) => currency.format(Number(cents) / 100)
  const headings = [m.year, m.expense, m.accumulated, m.book]
  const rows =
    result?.rows.map(({ expense, accumulated, book }, i) => [
      number.format(i + 1),
      money(expense),
      money(accumulated),
      money(book),
    ]) ?? []
  const copy = result
    ? [
        [m.method, m[method], method === "double" ? m.switchHint : ""],
        [m.total, money(result.total)],
        [],
        headings,
        ...rows,
      ]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.inputs}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => (
          <div key={k} className="grid min-w-0 gap-1.5">
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]}
            </label>
            <Input
              id={id + k}
              ref={k === "cost" ? first : undefined}
              dir="ltr"
              className="h-11 tabular-nums md:text-base"
              inputMode={k === "years" ? "numeric" : "decimal"}
              value={input[k]}
              onChange={(e) => setInput({ ...input, [k]: e.target.value })}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "error" : undefined}
            />
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
        <fieldset className="min-w-0 text-sm">
          <legend className="mb-1 font-medium">{m.method}</legend>
          {methods.map((key) => (
            <label
              key={key}
              className="flex min-h-10 cursor-pointer items-center gap-2"
            >
              <input
                className="size-4 shrink-0 accent-primary"
                type="radio"
                name={id}
                value={key}
                checked={method === key}
                onChange={() => setMethod(key)}
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted-foreground">
          {method === "double" ? m.switchHint : m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.first}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div role="status" className="grid min-w-0 gap-2">
          <strong dir="ltr" className="text-3xl tabular-nums rtl:text-right">
            {rows[0]?.[1] ?? "—"}
          </strong>
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-4 text-sm">
              <span>{m.total}</span>
              <strong dir="ltr" className="text-base tabular-nums">
                {money(result.total)}
              </strong>
            </div>
            <div
              role="region"
              aria-label={m[method]}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The schedule scrolls on small screens and for long useful lives.
              tabIndex={0}
              className="max-h-96 min-w-0 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
            >
              <table className="w-full text-end text-sm tabular-nums max-sm:block">
                <thead className="bg-muted [overflow-wrap:normal] max-sm:sr-only sm:sticky sm:top-0">
                  <tr>
                    {headings.map((h) => (
                      <th
                        scope="col"
                        key={h}
                        className="p-2 text-end font-medium first:text-start first:whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y max-sm:block">
                  {rows.map(([year, ...amounts]) => (
                    <tr
                      key={year}
                      className="max-sm:grid max-sm:gap-1 max-sm:p-2"
                    >
                      <th
                        scope="row"
                        className="text-start sm:p-2 sm:font-normal"
                      >
                        <span className="sm:hidden">{m.year} </span>
                        {year}
                      </th>
                      {amounts.map((amount, i) => (
                        <td
                          key={headings[i + 1]}
                          className="max-sm:flex max-sm:flex-wrap max-sm:items-baseline max-sm:justify-between max-sm:gap-x-2 sm:p-2 sm:whitespace-nowrap"
                        >
                          <span
                            aria-hidden="true"
                            className="text-start text-muted-foreground sm:hidden"
                          >
                            {headings[i + 1]}
                          </span>
                          <bdi dir="ltr">{amount}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
