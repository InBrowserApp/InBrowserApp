import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Mode } from "./core/payback"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  cost: "10000",
  rate: "10",
  annual: "4000",
  years: "5",
  flows: "3000\n4200\n6800",
}
const blank = { cost: "", rate: "", annual: "", years: "", flows: "" }
export default function PaybackPeriodCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [mode, setMode] = useState<Mode>("fixed")
  const { errors, result } = calculate(input, mode, lang)
  const empty = Object.values(input).every((v) => !v.trim())
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const number = new Intl.NumberFormat(lang)
  const headings = [m.year, m.cash, m.balance, m.discountBalance]
  const rows =
    result?.rows.map(({ cash, balance, discountBalance }, i) => [
      number.format(i),
      cash,
      balance,
      discountBalance,
    ]) ?? []
  const keys = ["simple", "discounted"] as const
  const copy = result
    ? [
        m.results,
        ...keys.map((key) => [m[key], result[key] ?? m.none].join("\t")),
        result.reversal ? m.reversal : "",
        headings.join("\t"),
        ...rows.map((row) => row.join("\t")),
      ].join("\n")
    : ""
  function field(k: "cost" | "rate" | "years" | "annual") {
    return (
      <div key={k} className="grid min-w-0 gap-1.5">
        <label htmlFor={id + k} className="text-sm font-medium">
          {m[k]}
        </label>
        <Input
          id={id + k}
          ref={k === "cost" ? first : undefined}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          inputMode="decimal"
          value={input[k]}
          onChange={(e) => setInput({ ...input, [k]: e.target.value })}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? id + k + "error" : undefined}
        />
        {errors[k] && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {k === "rate"
              ? m.rateError
              : k === "years"
                ? m.yearsError
                : m.costError}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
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
        {field("cost")}
        {field("rate")}
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label={m.mode}
        >
          {(["fixed", "series"] as const).map((k) => (
            <Button
              className="h-auto min-h-11 whitespace-normal"
              key={k}
              aria-pressed={mode === k}
              variant={mode === k ? "default" : "outline"}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {mode === "fixed" ? (
          <>
            {field("annual")}
            {field("years")}
          </>
        ) : (
          <>
            <label htmlFor={id} className="text-sm font-medium">
              {m.flows}
            </label>
            <Textarea
              id={id}
              dir="ltr"
              className="field-sizing-fixed h-40 leading-7 tabular-nums md:text-base"
              spellCheck={false}
              value={input.flows}
              onChange={(e) => setInput({ ...input, flows: e.target.value })}
              aria-invalid={!!errors.flows}
              aria-describedby={id + (errors.flows ? "error" : "hint")}
            />
            {errors.flows && (
              <p
                id={id + "error"}
                role="alert"
                className="text-sm text-destructive"
              >
                {errors.flows === "limit"
                  ? m.limit
                  : m.lineError.replace("{line}", number.format(errors.flows))}
              </p>
            )}
            <p id={id + "hint"} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          </>
        )}
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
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
          {result ? (
            <>
              <dl className="grid grid-cols-2 gap-3">
                {keys.map((key) => (
                  <div key={key} className="grid min-w-0 content-start gap-2">
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd
                      className={
                        result[key]
                          ? "text-3xl font-semibold tabular-nums"
                          : "font-medium"
                      }
                    >
                      {result[key] ? (
                        <bdi dir="ltr">{result[key]}</bdi>
                      ) : (
                        m.none
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {result.reversal && <p className="text-sm">{m.reversal}</p>}
            </>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        {result && (
          <div
            role="region"
            aria-label={m.balance + " · " + m.discountBalance}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling through long cash flow tables.
            tabIndex={0}
            className="max-h-80 min-w-0 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
          >
            <table className="w-full text-end text-xs [overflow-wrap:normal] tabular-nums sm:text-sm [&_td]:px-1 sm:[&_td]:px-2 [&_th]:px-1 sm:[&_th]:px-2">
              <thead className="sticky top-0 bg-muted">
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
              <tbody className="divide-y">
                {rows.map(([period, ...values]) => (
                  <tr key={period}>
                    <th scope="row" className="p-2 text-start font-normal">
                      {period}
                    </th>
                    {values.map((value, i) => (
                      <td
                        key={headings[i + 1]}
                        className="p-2 whitespace-nowrap"
                      >
                        <bdi dir="ltr">{value}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
