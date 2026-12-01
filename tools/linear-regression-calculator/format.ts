import type { Decimal } from "decimal.js"

function formatNumber(value: Decimal, lang: string, digits = 10) {
  const number = value.toNumber()
  const magnitude = Math.abs(number)
  if (!Number.isFinite(number) || (magnitude < 2 ** -1022 && !value.isZero())) {
    return value.toExponential(digits - 1)
  }
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: digits,
    notation:
      magnitude >= 1e10 || (magnitude > 0 && magnitude < 1e-5)
        ? "scientific"
        : "standard",
  }).format(number)
}

export { formatNumber }
