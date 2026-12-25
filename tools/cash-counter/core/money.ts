import { parseDecimalText } from "@workspace/localized-number"

// Common face values, in major currency units, listed high to low.
// Keep notes and coins distinct even where they share a denomination.
export const currencies = {
  AED: [
    [1000, 500, 200, 100, 50, 20, 10, 5],
    [1, 0.5, 0.25],
  ],
  AUD: [
    [100, 50, 20, 10, 5],
    [2, 1, 0.5, 0.2, 0.1, 0.05],
  ],
  BRL: [
    [200, 100, 50, 20, 10, 5, 2],
    [1, 0.5, 0.25, 0.1, 0.05, 0.01],
  ],
  CAD: [
    [100, 50, 20, 10, 5],
    [2, 1, 0.5, 0.25, 0.1, 0.05],
  ],
  CHF: [
    [1000, 200, 100, 50, 20, 10],
    [5, 2, 1, 0.5, 0.2, 0.1, 0.05],
  ],
  CNY: [
    [100, 50, 20, 10, 5, 1, 0.5, 0.1],
    [1, 0.5, 0.1],
  ],
  EUR: [
    [500, 200, 100, 50, 20, 10, 5],
    [2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01],
  ],
  GBP: [
    [50, 20, 10, 5],
    [2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01],
  ],
  HKD: [
    [1000, 500, 100, 50, 20, 10],
    [10, 5, 2, 1, 0.5, 0.2, 0.1],
  ],
  IDR: [
    [100000, 50000, 20000, 10000, 5000, 2000, 1000],
    [1000, 500, 200, 100],
  ],
  ILS: [
    [200, 100, 50, 20],
    [10, 5, 2, 1, 0.5, 0.1],
  ],
  INR: [
    [500, 200, 100, 50, 20, 10, 5],
    [20, 10, 5, 2, 1, 0.5],
  ],
  JPY: [
    [10000, 5000, 2000, 1000],
    [500, 100, 50, 10, 5, 1],
  ],
  KRW: [
    [50000, 10000, 5000, 1000],
    [500, 100, 50, 10, 5, 1],
  ],
  MXN: [
    [1000, 500, 200, 100, 50, 20],
    [20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05],
  ],
  MYR: [
    [100, 50, 20, 10, 5, 1],
    [0.5, 0.2, 0.1, 0.05],
  ],
  NOK: [
    [1000, 500, 200, 100, 50],
    [20, 10, 5, 1],
  ],
  NZD: [
    [100, 50, 20, 10, 5],
    [2, 1, 0.5, 0.2, 0.1],
  ],
  PHP: [
    [1000, 500, 200, 100, 50, 20],
    [20, 10, 5, 1, 0.25, 0.05, 0.01],
  ],
  PLN: [
    [500, 200, 100, 50, 20, 10],
    [5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01],
  ],
  RUB: [
    [5000, 2000, 1000, 500, 200, 100, 50, 10, 5],
    [10, 5, 2, 1, 0.5, 0.1, 0.05, 0.01],
  ],
  SAR: [
    [500, 200, 100, 50, 10, 5],
    [2, 1, 0.5, 0.25, 0.1, 0.05, 0.01],
  ],
  SEK: [
    [1000, 500, 200, 100, 50, 20],
    [10, 5, 2, 1],
  ],
  SGD: [
    [1000, 100, 50, 10, 5, 2],
    [1, 0.5, 0.2, 0.1, 0.05],
  ],
  THB: [
    [1000, 500, 100, 50, 20],
    [10, 5, 2, 1, 0.5, 0.25],
  ],
  TRY: [
    [200, 100, 50, 20, 10, 5],
    [5, 1, 0.5, 0.25, 0.1, 0.05, 0.01],
  ],
  TWD: [
    [2000, 1000, 500, 200, 100],
    [50, 20, 10, 5, 1],
  ],
  USD: [
    [100, 50, 20, 10, 5, 2, 1],
    [1, 0.5, 0.25, 0.1, 0.05, 0.01],
  ],
  VND: [
    [
      500000, 200000, 100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200,
      100,
    ],
    [],
  ],
} as const
export type Currency = keyof typeof currencies
export const defaults: Record<string, Currency> = {
  en: "USD",
  de: "EUR",
  es: "EUR",
  fr: "EUR",
  it: "EUR",
  nl: "EUR",
  no: "NOK",
  sv: "SEK",
  pt: "BRL",
  pl: "PLN",
  ar: "SAR",
  he: "ILS",
  ru: "RUB",
  tr: "TRY",
  hi: "INR",
  ja: "JPY",
  ko: "KRW",
  id: "IDR",
  ms: "MYR",
  th: "THB",
  vi: "VND",
  "zh-CN": "CNY",
  "zh-TW": "TWD",
}

export type Count = Record<string, string>

export const maxQuantity = 999999
function sumAmounts(amounts: (number | null)[]) {
  let sum = 0
  for (const amount of amounts) {
    if (amount === null) return null
    sum += amount
  }
  return sum
}

export function calculate(code: Currency, input: Count, lang: string) {
  const digits = ["JPY", "KRW", "VND"].includes(code) ? 0 : 2
  const scale = 10 ** digits
  const groups = (["notes", "coins"] as const).map((kind, i) => {
    const rows = currencies[code][i]!.map((face) => {
      const key = kind + face
      const raw = input[key] ?? ""
      const parsed = parseDecimalText(raw, lang)
      const quantity =
        parsed.kind === "empty"
          ? 0
          : parsed.kind === "valid" &&
              /^\d+$/.test(parsed.value) &&
              Number(parsed.value) <= maxQuantity
            ? Number(parsed.value)
            : null
      const amount =
        quantity === null ? null : quantity * Math.round(face * scale)
      return { key, face, raw, quantity, amount }
    })
    return { kind, rows, total: sumAmounts(rows.map((r) => r.amount)) }
  })
  const total = sumAmounts(groups.map((g) => g.total))
  const parsed = parseDecimalText(input.expected ?? "", lang)
  let expected: number | null | undefined
  if (parsed.kind !== "empty") {
    const match =
      parsed.kind === "valid" && /^(\d{1,13})(?:\.(\d*))?$/.exec(parsed.value)
    expected = null
    if (match) {
      const fraction = match[2] ?? ""
      if (fraction.length <= digits)
        expected =
          Number(match[1]) * scale + Number(fraction.padEnd(digits, "0"))
    }
  }
  const difference =
    total !== null && expected != null ? total - expected : undefined
  return { digits, scale, groups, total, expected, difference }
}
