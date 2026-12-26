import { useEffect, useId, useState } from "react"

import type { Decimal } from "decimal.js"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { calculate, type Inputs } from "./core/fee"
import type english from "./messages/en.json"
export type Messages = typeof english

function percent(lang: string, rate: Decimal) {
  const format = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  if (rate.gt(0) && rate.lt("0.0001")) return "<" + format.format(0.0001)
  if (rate.lt(1) && rate.gt("0.9999")) return ">" + format.format(0.9999)
  if (rate.gt(1) && (rate.lt("1.0001") || !Number.isFinite(rate.toNumber())))
    return ">" + format.format(1)
  return (format.format as (value: string | number) => string)(rate.toString())
}

export default function PaymentFeeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [reverse, setReverse] = useState(false)
  const [places, setPlaces] = useState(2)
  const [input, setInput] = useState<Inputs>(() => ({
    amount: (100).toLocaleString(lang),
    rate: (3).toLocaleString(lang),
    fixed: (0.3).toLocaleString(lang, { minimumFractionDigits: 2 }),
  }))
  const { result, errors } = calculate(input, lang, reverse, places)
  const fields = [
    ["amount", reverse ? m.target : m.gross, m.amountError],
    ["rate", m.rate, m.rateError],
    ["fixed", m.fixed, m.fixedError],
  ] as const
  function moneyFormatter(useGrouping: boolean) {
    const format = new Intl.NumberFormat(lang, {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
      useGrouping,
    })
    // Give Intl a decimal string so large amounts retain the minor units.
    const localize = format.format as (n: string | number) => string
    return (value: Decimal) =>
      Number.isFinite(value.toNumber())
        ? localize(value.toFixed(places))
        : value.toFixed(places)
  }
  const money = moneyFormatter(true)
  const primary = result && (reverse ? result.gross : result.net)
  const copyValue = primary && moneyFormatter(false)(primary)
  const rows = result
    ? ([
        [reverse ? m.net : m.gross, money(reverse ? result.net : result.gross)],
        [m.fee, money(result.fee)],
        [m.effective, percent(lang, result.effective)],
      ] as const)
    : []
  return (
    <div className="grid min-w-0 items-start gap-5 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">{m.mode}</legend>
          <div className="flex flex-wrap gap-2">
            {(["forward", "reverse"] as const).map((option) => (
              <label
                key={option}
                className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
              >
                <input
                  type="radio"
                  name={id + "-mode"}
                  checked={reverse === (option === "reverse")}
                  className="size-4 shrink-0 accent-foreground"
                  onChange={() => setReverse(option === "reverse")}
                />
                {m[option]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid min-w-0 gap-x-4 gap-y-2 sm:grid-cols-2">
          {fields.map(([key, label, hint]) => {
            const error = input[key].trim() && errors[key] && hint
            const field = id + "-" + key
            return (
              <div
                key={key}
                className="grid min-w-0 gap-2 first:col-span-full sm:row-span-3 sm:grid-rows-subgrid"
              >
                <Label className="self-end" htmlFor={field}>
                  {label}
                </Label>
                <Input
                  className="h-11"
                  id={field}
                  inputMode="decimal"
                  dir="ltr"
                  value={input[key]}
                  onChange={(event) =>
                    setInput({ ...input, [key]: event.currentTarget.value })
                  }
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? field + "-error" : undefined}
                />
                {key === "fixed" && result?.roundedFixed && (
                  <p className="text-sm text-muted-foreground">
                    <bdi dir="ltr">≈ {money(result.roundedFixed)}</bdi>
                  </p>
                )}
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
          <Label htmlFor={id + "-precision"}>{m.places}</Label>
          <select
            id={id + "-precision"}
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            value={places}
            onChange={(event) => setPlaces(Number(event.currentTarget.value))}
          >
            {[0, 2, 3].map((digits) => (
              <option key={digits} value={digits}>
                {digits.toLocaleString(lang)}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-muted-foreground">{m.notice}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <h2 className="font-heading text-lg font-semibold">{m.breakdown}</h2>
        <div role="status">
          {primary && result ? (
            <>
              <dl className="grid gap-3">
                <div className="min-w-0 border-b pb-4">
                  <dt className="text-sm text-muted-foreground">
                    {reverse ? m.charge : m.net}
                  </dt>
                  <dd className="mt-1 font-heading text-3xl font-semibold tabular-nums">
                    <bdi dir="ltr">{money(primary)}</bdi>
                  </dd>
                </div>
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="min-w-0 font-medium tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {result.net.lt(0) && (
                <p className="mt-3 text-sm text-destructive">{m.loss}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {copyValue && (
          <ToolCopyButton
            key={copyValue}
            className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
            value={copyValue}
            copyLabel={reverse ? m.copyCharge : m.copyNet}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        )}
      </section>
    </div>
  )
}
