import type { Decimal } from "decimal.js"

function formatNumber(value: Decimal, lang: string, digits = 10) {
  const number = value.toNumber()
  const magnitude = Math.abs(number)
  if (!Number.isFinite(number) || (magnitude < 2 ** -1022 && !value.isZero())) {
    return value.toSignificantDigits(digits).toString()
  }
  const formatter = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: digits,
    notation:
      magnitude >= 1e10 || (magnitude > 0 && magnitude < 1e-5)
        ? "scientific"
        : "standard",
  })
  return (formatter.format as (value: string | number) => string)(
    value.toString()
  )
}

export { formatNumber }
