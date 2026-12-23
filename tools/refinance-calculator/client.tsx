import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  loans,
  rows,
  type Field,
  type InputValues,
} from "./core/refinance"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank: InputValues = {
  amount: "",
  current_rate: "",
  new_rate: "",
  remaining: "",
  term: "",
  fee: "",
  horizon: "",
}
function example(lang: string): InputValues {
  return {
    amount: "200000",
    current_rate: (6.5).toLocaleString(lang),
    new_rate: (5.5).toLocaleString(lang),
    remaining: "240",
    term: "360",
    fee: "4000",
    horizon: "60",
  }
}
const highlights = ["at", "breakEven", "lifetime"] as const
export default function RefinanceCalculator({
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
  const [input, setInput] = useState(() => example(lang))
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, result } = calculate(input, lang)
  const label = (text: string) =>
    text.replace("{months}", "\u2066" + result?.months + "\u2069")
  const comparisons = result
    ? {
        at: result.at,
        breakEven:
          result.breakEven === null
            ? m.never
            : result.breakEven === 0
              ? m.now
              : result.breakEven.toLocaleString(lang),
        lifetime: result.lifetime,
      }
    : null
  const copy =
    result && comparisons
      ? [
          m.amount + " — " + input.amount,
          m.fee + " — " + result.fee,
          ...highlights.map((k) => label(m[k]) + " — " + comparisons[k]),
          ...loans.map((loan) =>
            [
              m[loan],
              m.rate + " — " + input[`${loan}_rate`],
              loan === "current"
                ? m.remaining + " — " + input.remaining
                : m.term + " — " + input.term,
              ...rows.map((k) => label(m[k]) + " — " + result[loan][k]),
            ].join("\n")
          ),
        ].join("\n")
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
          inputMode={
            key === "remaining" || key === "term" || key === "horizon"
              ? "numeric"
              : "decimal"
          }
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          placeholder={key === "fee" ? "0" : undefined}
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
              setInput(empty ? example(lang) : blank)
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
              className="row-span-7 grid min-w-0 grid-rows-subgrid gap-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
            >
              <h3 id={id + loan} className="font-medium">
                {m[loan]}
              </h3>
              {field(`${loan}_rate`, m.rate)}
              {loan === "current"
                ? field("remaining", m.remaining)
                : field("term", m.term)}
            </div>
          ))}
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3 border-t pt-4 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("fee", m.fee)}
          {field("horizon", m.horizon)}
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
        <div className="grid min-w-0 gap-4">
          {result && comparisons ? (
            <>
              <dl
                aria-live="polite"
                className="grid min-w-0 gap-3 rounded-lg bg-muted p-4"
              >
                {highlights.map((k) => (
                  <div key={k}>
                    <dt className="text-sm text-muted-foreground">
                      {label(m[k])}
                    </dt>
                    <dd className="text-lg font-semibold tabular-nums">
                      <bdi>{comparisons[k]}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted-foreground">{m.negative}</p>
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
                          {label(m[k])}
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
