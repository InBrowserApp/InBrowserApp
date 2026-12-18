import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  loans,
  terms,
  rows,
  type Field,
  type InputValues,
} from "./core/offers"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank: InputValues = {
  amount: "",
  a_rate: "",
  a_months: "",
  a_fee: "",
  b_rate: "",
  b_months: "",
  b_fee: "",
}
const example: InputValues = {
  amount: "10000",
  a_rate: "0",
  a_months: "12",
  a_fee: "200",
  b_rate: "3",
  b_months: "12",
  b_fee: "",
}
const highlights = ["monthly", "total"] as const

export default function LoanComparisonCalculator({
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
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, result } = calculate(input, lang)
  const comparisons = highlights.map((key) => {
    const diff = result?.[key]
    const text = diff
      ? m.lower
          .replace("{loan}", m[diff.loan])
          .replace("{value}", "\u2066" + diff.value + "\u2069")
      : m.equal
    return { key, text }
  })
  const copy = result
    ? [
        m.amount + " — " + input.amount,
        ...loans.map((loan) =>
          [
            m[loan],
            m.rate + " — " + input[`${loan}_rate`],
            m.months + " — " + input[`${loan}_months`],
            ...rows.map((k) => m[k] + " — " + result[loan][k]),
          ].join("\n")
        ),
        ...comparisons.map(({ key, text }) => m[key] + " — " + text),
      ].join("\n\n")
    : ""
  function field(key: Field, label: string) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 content-start gap-1.5">
        <Label className="leading-snug" htmlFor={id + key}>
          {label}
        </Label>
        <Input
          ref={key === "amount" ? first : undefined}
          id={id + key}
          autoComplete="off"
          dir="ltr"
          inputMode={key.endsWith("months") ? "numeric" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          placeholder={key.endsWith("fee") ? "0" : undefined}
          value={input[key]}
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
            className="text-sm text-destructive"
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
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
        {field("amount", m.amount)}
        <div className="grid min-w-0 grid-cols-2 gap-3 border-t pt-4">
          {loans.map((loan) => (
            <div
              role="group"
              aria-labelledby={id + loan}
              key={loan}
              className="row-span-4 grid min-w-0 grid-rows-subgrid gap-3"
            >
              <h3 id={id + loan} className="font-medium">
                {m[loan]}
              </h3>
              {terms.map((k) => field(`${loan}_${k}`, m[k]))}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.comparison}</h2>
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
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result ? (
            <>
              <dl className="grid min-w-0 gap-3 rounded-lg bg-muted p-4">
                {comparisons.map(({ key: k, text }) => (
                  <div key={k}>
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd className="text-lg font-semibold tabular-nums">
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
              <div
                role="region"
                aria-label={m.comparison}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll wide financial figures.
                tabIndex={0}
                className="min-w-0 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
              >
                <table className="w-full text-sm tabular-nums">
                  <thead>
                    <tr>
                      <td />
                      {loans.map((loan) => (
                        <th
                          key={loan}
                          scope="col"
                          className="pb-2 text-end font-medium"
                        >
                          {m[loan]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((k) => (
                      <tr className="border-t" key={k}>
                        <th
                          scope="row"
                          className="min-w-20 py-2 pe-1 text-start font-normal hyphens-auto text-muted-foreground"
                        >
                          {m[k]}
                        </th>
                        {loans.map((loan) => (
                          <td
                            className="ps-3 text-end font-medium whitespace-nowrap"
                            key={loan}
                          >
                            <bdi dir="ltr">{result[loan][k]}</bdi>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
