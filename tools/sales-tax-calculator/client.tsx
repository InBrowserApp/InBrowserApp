import { useId, useState } from "react"

import type { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { convertTax, decimalPlaces, TaxDecimal, taxModes } from "./core/tax"
import type { DecimalPlaces, TaxMode } from "./core/tax"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

function readAmount(input: string, lang: string) {
  const parsed = parseDecimalText(input, lang)
  if (parsed.kind !== "valid") return null

  const value = new TaxDecimal(parsed.value)
  return value.lt(0) ? null : value
}

function formatAmount(
  format: Intl.NumberFormat,
  value: Decimal,
  places: number
) {
  const exact = value.toFixed(places)
  // Passing a decimal string keeps the exact amount in Intl.
  const localize = format.format as (value: number | string) => string
  return Number.isFinite(value.toNumber()) ? localize(exact) : exact
}

function SalesTaxCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const integer = new Intl.NumberFormat(lang, { useGrouping: false })
  const [mode, setMode] = useState<TaxMode>("addTax")
  const [price, setPrice] = useState(() => integer.format(100))
  const [rate, setRate] = useState(() => integer.format(10))
  const [places, setPlaces] = useState<DecimalPlaces>(2)
  const amount = readAmount(price, lang)
  const percent = readAmount(rate, lang)
  const result =
    amount && percent ? convertTax(amount, percent, mode, places) : null
  const [inputKey, outputKey] =
    mode === "addTax"
      ? (["beforeTax", "includingTax"] as const)
      : (["includingTax", "beforeTax"] as const)
  const resultKeys = [outputKey, inputKey, "taxAmount"] as const
  const moneyOptions = {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  }
  const moneyFormat = new Intl.NumberFormat(lang, moneyOptions)
  const fields = [
    {
      key: "price",
      label: messages[inputKey],
      value: price,
      error: price.trim() && !amount ? messages.priceError : undefined,
      change: setPrice,
    },
    {
      key: "rate",
      label: messages.taxRate,
      value: rate,
      error: rate.trim() && !percent ? messages.rateError : undefined,
      change: setRate,
    },
  ]
  const copyPrice =
    result &&
    formatAmount(
      new Intl.NumberFormat(lang, {
        ...moneyOptions,
        useGrouping: false,
      }),
      result[outputKey],
      places
    )

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.conversion}
          </legend>
          <div className="flex flex-wrap gap-2">
            {taxModes.map((option) => (
              <label
                key={option}
                className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
              >
                <input
                  type="radio"
                  name={id + "-mode"}
                  checked={mode === option}
                  className="size-4 shrink-0 accent-foreground"
                  onChange={() => setMode(option)}
                />
                {messages[option]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ key, label, value, error, change }) => {
            const field = id + "-" + key
            return (
              <div key={key} className="grid min-w-0 content-start gap-2">
                <Label htmlFor={field}>{label}</Label>
                <Input
                  className="h-11"
                  id={field}
                  inputMode="decimal"
                  dir="ltr"
                  value={value}
                  onChange={(event) => change(event.currentTarget.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? field + "-error" : undefined}
                />
                {error && (
                  <p className="text-sm text-destructive" id={field + "-error"}>
                    {error}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Label htmlFor={id + "-precision"}>{messages.decimalPlaces}</Label>
          <select
            id={id + "-precision"}
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            value={places}
            onChange={(event) =>
              setPlaces(Number(event.currentTarget.value) as DecimalPlaces)
            }
          >
            {decimalPlaces.map((digits) => (
              <option key={digits} value={digits}>
                {integer.format(digits)}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <h2 className="font-heading text-lg font-semibold">
          {messages.breakdown}
        </h2>
        <div role="status">
          {result ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              {resultKeys.map((key) => (
                <div
                  key={key}
                  className="min-w-0 first:col-span-2 first:border-b first:pb-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    {messages[key]}
                  </dt>
                  <dd
                    className="mt-1 font-heading text-lg font-semibold [overflow-wrap:anywhere] tabular-nums data-[primary=true]:text-3xl"
                    data-primary={key === outputKey}
                  >
                    <bdi>{formatAmount(moneyFormat, result[key], places)}</bdi>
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
        {copyPrice && (
          <ToolCopyButton
            key={copyPrice}
            className="min-h-10 justify-self-start"
            value={copyPrice}
            copyLabel={messages.copyResult}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
          />
        )}
      </section>
    </div>
  )
}

export default SalesTaxCalculator
