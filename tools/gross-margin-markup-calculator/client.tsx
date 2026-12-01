import { useId, useState } from "react"

import type { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import {
  calculatePricing,
  decimal,
  isValidPricingValue,
  pricingModes,
} from "./core/pricing"
import type { PricingMode } from "./core/pricing"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const scientificThreshold = "1e18"
const scientificDigits = 6

function readDecimal(input: string, lang: string) {
  const result = parseDecimalText(input, lang)
  return result.kind === "valid" ? decimal(result.value) : null
}

function formatDecimal(format: Intl.NumberFormat, value: Decimal) {
  // Intl accepts decimal strings and preserves their precision.
  return (format.format as (value: string | number) => string)(value.toString())
}

function formatMetric(
  lang: string,
  value: Decimal,
  style: "decimal" | "percent"
) {
  if (!Number.isFinite(value.toNumber())) {
    return style === "percent"
      ? value.times(100).toExponential(scientificDigits - 1) + "%"
      : value.toExponential(scientificDigits - 1)
  }

  const magnitude = value.abs()
  const small = !magnitude.isZero() && magnitude.lt("0.0001")
  const scientific =
    magnitude.gte(scientificThreshold) || (small && magnitude.lt("1e-8"))
  const options: Intl.NumberFormatOptions =
    small || scientific
      ? {
          maximumSignificantDigits: scientificDigits,
          notation: scientific ? "scientific" : "standard",
        }
      : style === "percent"
        ? { maximumFractionDigits: 2 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 4 }

  return formatDecimal(
    new Intl.NumberFormat(lang, { style, ...options }),
    value
  )
}

function GrossMarginMarkupCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const formatInput = new Intl.NumberFormat(lang, { useGrouping: false })
  const [mode, setMode] = useState<PricingMode>("sellingPrice")
  const [costInput, setCostInput] = useState(() => formatInput.format(80))
  const [values, setValues] = useState<Record<PricingMode, string>>(() => ({
    sellingPrice: formatInput.format(100),
    targetMargin: formatInput.format(20),
    targetMarkup: formatInput.format(25),
  }))
  const findingPrice = mode !== "sellingPrice"
  const cost = readDecimal(costInput, lang)
  const value = readDecimal(values[mode], lang)
  const validCost = cost && (findingPrice ? cost.gt(0) : cost.gte(0))
  const validValue = value && isValidPricingValue(value, mode)
  const result =
    validCost && validValue ? calculatePricing(cost, mode, value) : null
  const costError =
    costInput.trim() && !validCost
      ? findingPrice
        ? messages.positiveCostError
        : messages.costError
      : null
  const valueErrors = {
    sellingPrice: messages.priceError,
    targetMargin: messages.marginError,
    targetMarkup: messages.markupError,
  }
  const valueError =
    values[mode].trim() && !validValue ? valueErrors[mode] : null

  const fields = [
    {
      key: "cost",
      label: messages.unitCost,
      value: costInput,
      error: costError,
      change: setCostInput,
    },
    {
      key: "value",
      label: messages[mode],
      value: values[mode],
      error: valueError,
      change: (input: string) =>
        setValues((previous) => ({ ...previous, [mode]: input })),
    },
  ]
  const targetPrice = findingPrice ? result?.price : undefined
  const approximatePrice =
    targetPrice?.gte(scientificThreshold) && targetPrice.sd() > scientificDigits
  const copyPrice =
    targetPrice &&
    (Number.isFinite(targetPrice.toNumber())
      ? formatDecimal(
          new Intl.NumberFormat(lang, {
            useGrouping: false,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          targetPrice
        )
      : targetPrice.toFixed(2))
  const metrics = result && [
    {
      label: result.profit.lt(0) ? messages.grossLoss : messages.grossProfit,
      value: formatMetric(lang, result.profit, "decimal"),
      loss: result.profit.lt(0),
    },
    {
      label: messages.grossMargin,
      value: result.margin ? formatMetric(lang, result.margin, "percent") : "—",
      basis: result.margin ? messages.marginBasis : messages.zeroPrice,
      loss: result.margin?.lt(0),
    },
    {
      label: messages.markup,
      value: result.markup ? formatMetric(lang, result.markup, "percent") : "—",
      basis: result.markup ? messages.markupBasis : messages.zeroCost,
      loss: result.markup?.lt(0),
    },
  ]

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.calculateFrom}
          </legend>
          <div className="flex flex-wrap gap-2">
            {pricingModes.map((option) => (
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
          {fields.map(({ key, label, value: input, error, change }) => {
            const fieldId = id + "-" + key
            return (
              <div key={key} className="grid min-w-0 content-start gap-2">
                <Label htmlFor={fieldId}>{label}</Label>
                <Input
                  id={fieldId}
                  className="h-11"
                  dir="ltr"
                  inputMode="decimal"
                  value={input}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? fieldId + "-error" : undefined}
                  onChange={(event) => change(event.currentTarget.value)}
                />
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
        </div>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        {targetPrice && copyPrice && (
          <div className="grid gap-2 border-b pb-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0" role="status">
                <p className="text-sm text-muted-foreground">
                  {messages.minimumPrice}
                </p>
                <p className="font-heading text-3xl font-semibold [overflow-wrap:anywhere] tabular-nums">
                  <bdi>
                    {approximatePrice && "≈"}
                    {formatMetric(lang, targetPrice, "decimal")}
                  </bdi>
                </p>
              </div>
              <ToolCopyButton
                value={copyPrice}
                copyLabel={messages.copyPrice}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
                className="min-h-10"
              />
            </div>
            <p className="text-sm text-muted-foreground">{messages.rounding}</p>
          </div>
        )}
        <h2 className="font-heading text-lg font-semibold">
          {messages.result}
        </h2>
        <div role="status">
          {metrics ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
              {metrics.map(({ label, value: text, basis, loss }) => (
                <div
                  key={label}
                  className="min-w-0 first:col-span-2 sm:first:col-span-1"
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1">
                    <span
                      className={
                        "font-heading text-lg font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-xl" +
                        (loss ? " text-destructive" : "")
                      }
                    >
                      <bdi>{text}</bdi>
                    </span>
                    {basis && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {basis}
                      </p>
                    )}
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
      </section>
    </div>
  )
}

export default GrossMarginMarkupCalculator
