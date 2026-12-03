/// <reference lib="es2023.intl" />

const decimal = /^[+-]?(?:\d+\.?\d*|\.\d+)$/

export function invoiceFormatters(lang: string, currency: string) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 })
  const money = /^[a-z]{3}$/i.test(currency)
    ? new Intl.NumberFormat(lang, {
        style: "currency",
        currency,
        maximumFractionDigits: 20,
      })
    : null
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 20,
  })
  const date = new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  })
  return {
    amount(value: string) {
      if (!value) return ""
      if (decimal.test(value) && (value.split(".")[1]?.length ?? 0) <= 20) {
        if (money) return money.format(value as `${number}`)
        value = number.format(value as `${number}`)
      }
      return [value, currency].filter(Boolean).join(" ")
    },
    quantity(value: string, unit: string) {
      return [
        decimal.test(value) ? number.format(value as `${number}`) : value,
        unit,
      ]
        .filter(Boolean)
        .join(" ")
    },
    rate(value: string) {
      return decimal.test(value)
        ? percent.format(`${value}e-2` as `${number}`)
        : value
    },
    date(value: string) {
      const iso = value.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3")
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return value
      const parsed = new Date(iso + "T00:00:00Z")
      return Number.isFinite(parsed.getTime()) &&
        parsed.toISOString().startsWith(iso)
        ? date.format(parsed)
        : value
    },
  }
}
