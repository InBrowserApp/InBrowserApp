import Decimal from "decimal.js"

import type { LengthUnit } from "./screen"

function formatDecimal(format: Intl.NumberFormat, value: Decimal) {
  // Pass the decimal text to preserve its precision through Intl formatting.
  return (format.format as (value: string | number) => string)(value.toString())
}

export function formatMetric(
  value: Decimal,
  lang: string,
  digits: number,
  unit?: LengthUnit | "millimeter"
) {
  const unitOptions = unit ? ({ style: "unit", unit } as const) : {}
  if (!Number.isFinite(value.toNumber())) {
    return new Intl.NumberFormat(lang, unitOptions)
      .formatToParts(1)
      .map((part) =>
        part.type === "integer" ? value.toExponential(4) : part.value
      )
      .join("")
  }

  const scientific = value.gte("1e12") || value.lt(new Decimal(10).pow(-digits))
  const format = new Intl.NumberFormat(lang, {
    ...unitOptions,
    ...(scientific
      ? { notation: "scientific", maximumSignificantDigits: 5 }
      : { maximumFractionDigits: digits }),
  })

  return formatDecimal(format, value)
}

export function formatDiagonal(value: Decimal, lang: string) {
  if (value.gte("1e15") || value.lt("1e-6")) {
    return value.toSignificantDigits(16).toExponential()
  }
  return formatDecimal(
    new Intl.NumberFormat(lang, {
      useGrouping: false,
      maximumSignificantDigits: 16,
    }),
    value
  )
}
