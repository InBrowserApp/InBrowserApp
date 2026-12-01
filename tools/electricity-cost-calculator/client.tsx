import { useId, useState } from "react"

import type { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { applianceEnergy, EnergyDecimal, estimateCost } from "./core/estimate"
import type { PowerUnit } from "./core/estimate"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const modes = ["appliance", "knownUsage"] as const
const powerUnits = ["W", "kW"] as const
const zero = new EnergyDecimal(0)

function readNonnegative(input: string, lang: string) {
  const parsed = parseDecimalText(input, lang)
  if (parsed.kind !== "valid") return null

  const value = new EnergyDecimal(parsed.value)
  return value.lt(0) ? null : value
}

function exactFormat(
  format: Intl.NumberFormat,
  value: Decimal,
  overflow = (amount: Decimal) => amount.toExponential(5)
) {
  // Intl accepts decimal strings for the exact value.
  const localize = format.format as (amount: string | number) => string
  return Number.isFinite(value.toNumber())
    ? localize(value.toString())
    : overflow(value)
}

function ElectricityCostCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const inputFormat = new Intl.NumberFormat(lang, { useGrouping: false })
  const [mode, setMode] = useState<(typeof modes)[number]>("appliance")
  const [powerUnit, setPowerUnit] = useState<PowerUnit>("W")
  const [draft, setDraft] = useState(() => ({
    power: inputFormat.format(1500),
    hours: inputFormat.format(2),
    days: inputFormat.format(30),
    usage: inputFormat.format(300),
    rate: inputFormat.format(0.25),
    fixed: "",
  }))

  const power = readNonnegative(draft.power, lang)
  const hours = readNonnegative(draft.hours, lang)
  const days = readNonnegative(draft.days, lang)
  const values = {
    power,
    hours: hours?.lte(24) ? hours : null,
    days: days?.gt(0) && days.isInteger() ? days : null,
    usage: readNonnegative(draft.usage, lang),
    rate: readNonnegative(draft.rate, lang),
    fixed: draft.fixed.trim() ? readNonnegative(draft.fixed, lang) : zero,
  }
  const appliance = mode === "appliance"
  const fields = appliance
    ? (["power", "hours", "days", "rate"] as const)
    : (["usage", "rate", "fixed"] as const)
  const energy =
    appliance && values.power && values.hours && values.days
      ? applianceEnergy(values.power, powerUnit, values.hours, values.days)
      : null
  const usage = appliance ? energy?.total : values.usage
  const fixed = appliance ? zero : values.fixed
  const result =
    usage && values.rate && fixed
      ? { ...estimateCost(usage, values.rate, fixed), usage }
      : null
  const daily = energy && values.rate ? energy.daily.times(values.rate) : null

  const moneyOptions = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  const moneyFormat = new Intl.NumberFormat(lang, moneyOptions)
  const dailyMoneyFormat = new Intl.NumberFormat(lang, {
    ...moneyOptions,
    maximumFractionDigits: 4,
  })
  const energyFormat = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const tinyNumberFormat = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 4,
  })
  const formatEstimate = (format: Intl.NumberFormat, amount: Decimal) =>
    exactFormat(
      amount.gt(0) && amount.lt("0.0001") ? tinyNumberFormat : format,
      amount
    )
  const formatEnergy = (amount: Decimal) =>
    formatEstimate(energyFormat, amount) + " kWh"
  const formatMoney = (amount: Decimal) => exactFormat(moneyFormat, amount)
  const copyPrice =
    result &&
    exactFormat(
      new Intl.NumberFormat(lang, { ...moneyOptions, useGrouping: false }),
      result.total,
      (amount) => amount.toFixed(2)
    )
  const metrics = result && [
    { label: messages.totalCost, value: formatMoney(result.total) },
    { label: messages.energyUsed, value: formatEnergy(result.usage) },
    ...(energy && daily
      ? [
          { label: messages.dailyEnergy, value: formatEnergy(energy.daily) },
          {
            label: messages.dailyCost,
            value: formatEstimate(dailyMoneyFormat, daily),
          },
        ]
      : [
          {
            label: messages.energyCharge,
            value: formatMoney(result.energyCharge),
          },
          {
            label: messages.fixedCharge,
            value: formatMoney(result.fixedCharge),
          },
        ]),
  ]

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.calculateFrom}
          </legend>
          <div className="flex flex-wrap gap-2">
            {modes.map((option) => (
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
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((key) => {
            const fieldId = id + "-" + key
            const error =
              draft[key].trim() &&
              !values[key] &&
              (key === "hours"
                ? messages.hoursError
                : key === "days"
                  ? messages.daysError
                  : messages.numberError)
            const halfWidth = key === "hours" || key === "days"
            return (
              <div
                key={key}
                className={
                  "row-span-2 grid min-w-0 grid-rows-subgrid " +
                  (halfWidth ? "" : "col-span-2 sm:col-span-1")
                }
              >
                <Label className="leading-snug" htmlFor={fieldId}>
                  {messages[key]}
                </Label>
                <div className="grid content-start gap-2">
                  <div
                    className={
                      key === "power"
                        ? "grid grid-cols-[minmax(0,1fr)_auto] gap-2"
                        : undefined
                    }
                  >
                    <Input
                      id={fieldId}
                      dir="ltr"
                      className="h-11"
                      inputMode={key === "days" ? "numeric" : "decimal"}
                      value={draft[key]}
                      placeholder={
                        key === "fixed" ? inputFormat.format(0) : undefined
                      }
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? fieldId + "-error" : undefined}
                      onChange={(event) => {
                        const value = event.currentTarget.value
                        setDraft((previous) => ({ ...previous, [key]: value }))
                      }}
                    />
                    {key === "power" && (
                      <select
                        className="h-11 min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
                        aria-label={messages.powerUnit}
                        value={powerUnit}
                        onChange={(event) =>
                          setPowerUnit(event.currentTarget.value as PowerUnit)
                        }
                      >
                        {powerUnits.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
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
              </div>
            )
          })}
        </div>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <h2 className="font-heading text-lg font-semibold">
          {messages.summary}
        </h2>
        <div role="status">
          {metrics ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {metrics.map(({ label, value }, index) => (
                <div
                  key={label}
                  className="min-w-0 first:col-span-full first:border-b first:pb-3 max-sm:nth-2:col-span-2"
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd
                    className="mt-1 font-heading text-lg font-semibold [overflow-wrap:anywhere] tabular-nums data-[primary=true]:text-3xl"
                    data-primary={index === 0}
                  >
                    <bdi dir="ltr">{value}</bdi>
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
            copyLabel={messages.copyCost}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
          />
        )}
      </section>
    </div>
  )
}

export default ElectricityCostCalculator
