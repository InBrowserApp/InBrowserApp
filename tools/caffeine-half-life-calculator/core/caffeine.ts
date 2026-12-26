import { parseDecimalText } from "@workspace/localized-number"

// Approximate serving sizes and amounts from EFSA's caffeine overview.
export const servings = {
  coffee: [200, 90],
  espresso: [60, 80],
  tea: [220, 50],
  cola: [355, 40],
  energy: [250, 80],
} as const
export type Drink = {
  id: number
  kind: keyof typeof servings | "custom"
  time: string
  amount: string
}
export const example: Drink[] = [
  { id: 0, kind: "coffee", time: "13:00", amount: "90" },
  { id: 1, kind: "tea", time: "18:00", amount: "50" },
]

function minutes(clock: string) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(clock)) return NaN
  return Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3))
}

function decimal(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  return parsed.kind === "valid" && /^\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ? Number(parsed.value)
    : NaN
}

export function estimate(
  drinks: Drink[],
  bed: string,
  half: string,
  lang: string
) {
  const end = minutes(bed)
  const hours = decimal(half, lang)
  const invalidBed = Number.isNaN(end)
  const invalidHalf = !(hours >= 1 && hours <= 24)
  const rows = drinks.map((drink) => {
    const start = minutes(drink.time)
    const amount = decimal(drink.amount, lang)
    // Choose the most recent occurrence, including the exact bedtime.
    const elapsed = (end - start + 1440) % 1440
    return {
      previous: start > end,
      invalidTime: Number.isNaN(start),
      invalidAmount:
        drink.amount.trim() !== "" && !(amount >= 1 && amount <= 2000),
      amount,
      left: amount * 2 ** (-elapsed / (60 * hours)),
    }
  })
  const invalidTime = invalidBed || rows.some((row) => row.invalidTime)
  const invalidAmount = rows.some((row) => row.invalidAmount)
  const total =
    invalidHalf ||
    invalidTime ||
    invalidAmount ||
    drinks.some((drink) => !drink.amount.trim())
      ? undefined
      : {
          intake: rows.reduce((sum, row) => sum + row.amount, 0),
          left: rows.reduce((sum, row) => sum + row.left, 0),
        }
  return { rows, total, invalidBed, invalidTime, invalidAmount, invalidHalf }
}
