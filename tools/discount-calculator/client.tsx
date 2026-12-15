import { useId, useState } from "react"
import type { Decimal } from "decimal.js"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { calculateDiscount, readPrice, readRate } from "./core/discount"
import type english from "./messages/en.json"

export type Messages = typeof english

function localize(format: Intl.NumberFormat, value: Decimal) {
  // A decimal string preserves cents even above Number.MAX_SAFE_INTEGER.
  return (format.format as (value: string | number) => string)(value.toString())
}

export default function DiscountCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const integer = new Intl.NumberFormat(lang, { useGrouping: false })
  const [input, setInput] = useState(() => ({
    price: integer.format(80),
    discount: integer.format(25),
    extra: "",
  }))
  const [places, setPlaces] = useState(2)
  const price = readPrice(input.price, lang)
  const discount = readRate(input.discount, lang)
  const extra = readRate(input.extra.trim() || "0", lang)
  const result =
    price && discount && extra
      ? calculateDiscount(price, discount, extra, places)
      : null
  const digits = {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  }
  const money = new Intl.NumberFormat(lang, digits)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 6,
  })
  const copyPrice = result
    ? localize(
        new Intl.NumberFormat(lang, { ...digits, useGrouping: false }),
        result.pay
      )
    : ""

  function field(key: keyof typeof input, value: Decimal | null) {
    const fieldId = id + key
    const invalid = !!input[key].trim() && !value
    const description = [
      invalid && fieldId + "-error",
      key !== "price" && id + "-hint",
    ]
      .filter(Boolean)
      .join(" ")
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
        <Label
          htmlFor={fieldId}
          className="leading-snug [overflow-wrap:anywhere]"
        >
          {m[key]}
        </Label>
        <div>
          <Input
            id={fieldId}
            className="h-11 tabular-nums"
            dir="ltr"
            inputMode="decimal"
            value={input[key]}
            required={key !== "extra"}
            placeholder={key === "extra" ? m.optional : undefined}
            onChange={(event) =>
              setInput({ ...input, [key]: event.currentTarget.value })
            }
            aria-invalid={invalid || undefined}
            aria-describedby={description || undefined}
          />
          {invalid && (
            <p
              id={fieldId + "-error"}
              className="mt-2 text-sm text-destructive"
            >
              {key === "price" ? m.priceError : m.rateError}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">{field("price", price)}</div>
        <div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {field("discount", discount)}
            {field("extra", extra)}
          </div>
          <p id={id + "-hint"} className="mt-2 text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Label htmlFor={id + "places"}>{m.places}</Label>
          <select
            id={id + "places"}
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            value={places}
            onChange={(event) => setPlaces(Number(event.currentTarget.value))}
          >
            {[0, 2, 3].map((n) => (
              <option key={n} value={n}>
                {integer.format(n)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-5 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div role="status" className="grow">
          <dl className="grid gap-4 [overflow-wrap:anywhere] tabular-nums">
            <div className="border-b pb-4">
              <dt className="font-medium">{m.pay}</dt>
              <dd className="mt-1 text-3xl font-semibold">
                <bdi>{result ? localize(money, result.pay) : "—"}</bdi>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <dt>{m.save}</dt>
              <dd className="text-lg font-semibold">
                <bdi>{result ? localize(money, result.save) : "—"}</bdi>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <dt>{m.combined}</dt>
              <dd className="text-lg font-semibold">
                <bdi>
                  {result ? localize(percent, result.percent.div(100)) : "—"}
                </bdi>
              </dd>
            </div>
          </dl>
          <div
            aria-hidden="true"
            className="mt-2 h-2 overflow-hidden rounded-full bg-muted-foreground/20"
          >
            <div
              className="h-full rounded-full bg-emerald-700 dark:bg-emerald-400"
              style={{ width: `${result?.percent.toNumber() ?? 0}%` }}
            />
          </div>
        </div>
        <ToolCopyButton
          key={copyPrice}
          value={copyPrice}
          className="min-h-10 self-start"
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
        />
      </div>
    </div>
  )
}
