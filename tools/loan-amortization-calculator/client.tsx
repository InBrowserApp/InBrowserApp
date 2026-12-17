import { useId, useState } from "react"

import type { Decimal } from "decimal.js"

import { parseNumber } from "@workspace/localized-number"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import {
  amortizeLoan,
  MAX_AMOUNT,
  MAX_ANNUAL_RATE,
  MAX_MONTHS,
  MIN_AMOUNT,
  repaymentMethods,
} from "@workspace/loan-amortization"
import type { LoanMethod } from "@workspace/loan-amortization"
import type englishMessages from "./messages/en.json"
import { PaymentSchedule } from "./payment-schedule"

export type Messages = typeof englishMessages

const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"

const fields = ["amount", "annualRate", "term"] as const
type Field = (typeof fields)[number]
type LoanDraft = Record<Field, string> & {
  unit: "years" | "months"
  method: LoanMethod
}

function numericInput(value: string, lang: string) {
  const parsed = parseNumber(value, lang)
  return parsed.kind === "valid" ? parsed.value : NaN
}

function LoanAmortizationCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const integer = new Intl.NumberFormat(lang, { useGrouping: false })
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  // Decimal strings preserve cents without a conversion to binary floating point.
  const localizedDecimal = money.format as (value: string | number) => string
  const formatMoney = (amount: Decimal) => localizedDecimal(amount.toFixed(2))
  const [draft, setDraft] = useState<LoanDraft>({
    amount: integer.format(12_000),
    annualRate: integer.format(12),
    term: integer.format(1),
    unit: "years",
    method: "fixedPayment",
  })
  const [page, setPage] = useState(0)

  const amount = numericInput(draft.amount, lang)
  const annualRate = numericInput(draft.annualRate, lang)
  const months =
    numericInput(draft.term, lang) * (draft.unit === "years" ? 12 : 1)
  const validAmount = amount >= MIN_AMOUNT && amount <= MAX_AMOUNT
  const validRate = annualRate >= 0 && annualRate <= MAX_ANNUAL_RATE
  const validTerm =
    Number.isInteger(months) && months >= 1 && months <= MAX_MONTHS
  const result =
    validAmount && validRate && validTerm
      ? amortizeLoan({ amount, annualRate, months, method: draft.method })
      : null
  const errors: Record<Field, string | undefined> = {
    amount:
      draft.amount.trim() && !validAmount
        ? messages.amountError
            .replace("{min}", money.format(MIN_AMOUNT))
            .replace("{max}", money.format(MAX_AMOUNT))
        : undefined,
    annualRate:
      draft.annualRate.trim() && !validRate
        ? messages.rateError.replace("{max}", integer.format(MAX_ANNUAL_RATE))
        : undefined,
    term:
      draft.term.trim() && !validTerm
        ? messages.termError.replace("{max}", integer.format(MAX_MONTHS))
        : undefined,
  }
  const summary = result && [
    { label: messages.firstPayment, value: result.payments[0]!.payment },
    { label: messages.lastPayment, value: result.payments.at(-1)!.payment },
    { label: messages.totalInterest, value: result.totalInterest },
    { label: messages.totalPaid, value: result.totalPaid },
  ]

  function updateLoan(change: Partial<LoanDraft>) {
    setDraft((previous) => ({ ...previous, ...change }))
    setPage(0)
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="grid content-start gap-4 rounded-xl border bg-card p-4 sm:p-6">
          <h2 className="font-heading text-lg font-semibold">
            {messages.loanDetails}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => {
              const fieldId = `${id}-${field}`
              const error = errors[field]
              return (
                <div key={field} className="grid min-w-0 content-start gap-2">
                  <Label htmlFor={fieldId}>{messages[field]}</Label>
                  <div
                    className={
                      field === "term"
                        ? "grid grid-cols-[minmax(0,1fr)_auto] gap-2"
                        : undefined
                    }
                  >
                    <Input
                      id={fieldId}
                      className="h-11"
                      dir="ltr"
                      inputMode="decimal"
                      value={draft[field]}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? fieldId + "-error" : undefined}
                      onChange={(event) =>
                        updateLoan({ [field]: event.currentTarget.value })
                      }
                    />
                    {field === "term" && (
                      <select
                        className={selectClass}
                        aria-label={messages.termUnit}
                        value={draft.unit}
                        onChange={(event) =>
                          updateLoan({
                            unit:
                              event.currentTarget.value === "years"
                                ? "years"
                                : "months",
                          })
                        }
                      >
                        <option value="years">{messages.years}</option>
                        <option value="months">{messages.months}</option>
                      </select>
                    )}
                  </div>
                  {error && (
                    <p
                      id={fieldId + "-error"}
                      className="text-sm text-destructive"
                    >
                      {error}
                    </p>
                  )}
                </div>
              )
            })}
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-medium">
                {messages.method}
              </legend>
              <div className="grid gap-2">
                {repaymentMethods.map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm"
                  >
                    <input
                      type="radio"
                      name={id + "-method"}
                      className="size-4 shrink-0 accent-foreground"
                      checked={draft.method === type}
                      onChange={() => updateLoan({ method: type })}
                    />
                    {messages[type]}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <section className="grid content-start gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
          <h2 className="font-heading text-lg font-semibold">
            {messages.summary}
          </h2>
          <div role="status">
            {summary ? (
              <dl className="grid grid-cols-2 gap-x-3 gap-y-4">
                {summary.map(({ label, value }) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-heading text-lg font-semibold break-all tabular-nums sm:text-2xl">
                      <bdi>{formatMoney(value)}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm text-muted-foreground">
                {messages.emptyResult}
              </p>
            )}
          </div>
          {result && (
            <div className="grid gap-2 border-t pt-4">
              <div
                className="flex h-2.5 overflow-hidden rounded-full bg-foreground/25"
                aria-hidden="true"
              >
                <span
                  className="bg-foreground"
                  style={{
                    width: `${result.borrowed.div(result.totalPaid).times(100).toNumber()}%`,
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span
                    className="size-2 rounded-full bg-foreground"
                    aria-hidden="true"
                  />
                  {messages.principal}
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="size-2 rounded-full bg-foreground/25"
                    aria-hidden="true"
                  />
                  {messages.interest}
                </span>
              </div>
            </div>
          )}
        </section>
      </div>

      {result && (
        <PaymentSchedule
          lang={lang}
          messages={messages}
          formatMoney={formatMoney}
          payments={result.payments}
          page={page}
          onPage={setPage}
        />
      )}
    </div>
  )
}

export default LoanAmortizationCalculator
