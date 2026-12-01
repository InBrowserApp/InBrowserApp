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

function readDecimal(input: string, lang: string) {
  const result = parseDecimalText(input, lang)
  return result.kind === "valid" ? decimal(result.value) : null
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

  const moneyFormat = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })
  const percentFormat = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const copyFormat = new Intl.NumberFormat(lang, {
    useGrouping: false,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  // Intl accepts decimal strings and preserves their precision.
  const formatDecimal = (format: Intl.NumberFormat, value: Decimal) =>
    (format.format as (value: string) => string)(value.toString())
  const metrics = result && [
    {
      label: result.profit.lt(0) ? messages.grossLoss : messages.grossProfit,
      value: formatDecimal(moneyFormat, result.profit),
      loss: result.profit.lt(0),
    },
    {
      label: messages.grossMargin,
      value: result.margin ? formatDecimal(percentFormat, result.margin) : "—",
      basis: result.margin ? messages.marginBasis : messages.zeroPrice,
      loss: result.margin?.lt(0),
    },
    {
      label: messages.markup,
      value: result.markup ? formatDecimal(percentFormat, result.markup) : "—",
      basis: result.markup ? messages.markupBasis : messages.zeroCost,
      loss: result.markup?.lt(0),
    },
  ]

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "-mode"}>{messages.calculateFrom}</Label>
          <select
            id={id + "-mode"}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            value={mode}
            onChange={(event) =>
              setMode(event.currentTarget.value as PricingMode)
            }
          >
            {pricingModes.map((option) => (
              <option key={option} value={option}>
                {messages[option]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid min-w-0 content-start gap-2">
            <Label htmlFor={id + "-cost"}>{messages.unitCost}</Label>
            <Input
              id={id + "-cost"}
              className="h-11"
              dir="ltr"
              inputMode="decimal"
              value={costInput}
              aria-invalid={costError ? true : undefined}
              aria-describedby={costError ? id + "-cost-error" : undefined}
              onChange={(event) => setCostInput(event.currentTarget.value)}
            />
            {costError && (
              <p id={id + "-cost-error"} className="text-sm text-destructive">
                {costError}
              </p>
            )}
          </div>
          <div className="grid min-w-0 content-start gap-2">
            <Label htmlFor={id + "-value"}>{messages[mode]}</Label>
            <Input
              id={id + "-value"}
              className="h-11"
              dir="ltr"
              inputMode="decimal"
              value={values[mode]}
              aria-invalid={valueError ? true : undefined}
              aria-describedby={valueError ? id + "-value-error" : undefined}
              onChange={(event) => {
                const input = event.currentTarget.value
                setValues((previous) => ({ ...previous, [mode]: input }))
              }}
            />
            {valueError && (
              <p id={id + "-value-error"} className="text-sm text-destructive">
                {valueError}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        {findingPrice && result && (
          <div className="grid gap-2 border-b pb-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0" role="status">
                <p className="text-sm text-muted-foreground">
                  {messages.minimumPrice}
                </p>
                <p className="font-heading text-3xl font-semibold [overflow-wrap:anywhere] tabular-nums">
                  <bdi>{formatDecimal(moneyFormat, result.price)}</bdi>
                </p>
              </div>
              <ToolCopyButton
                value={formatDecimal(copyFormat, result.price)}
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
                <div key={label} className="min-w-0">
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
