import { parseDecimalText } from "@workspace/localized-number"

export const groups = {
  assets: [
    "cash",
    "investments",
    "retirement",
    "property",
    "vehicles",
    "otherAssets",
  ],
  debts: ["mortgages", "auto", "education", "cards", "personal", "otherDebts"],
} as const
export type Field = (typeof groups)[keyof typeof groups][number]
export type Entries = Partial<Record<Field, string>>
export const example: Entries = {
  cash: "8000",
  investments: "12000",
  property: "250000",
  mortgages: "180000",
  cards: "2000",
}

export function calculate(input: Entries, lang: string) {
  const errors = new Set<Field>()
  // Six amounts per side, each below 10^14 cents, stay within safe integer range.
  function sum(fields: readonly Field[]) {
    let total = 0
    for (const key of fields) {
      const raw = input[key]?.trim()
      if (!raw) continue
      const parsed =
        raw.length <= 32
          ? parseDecimalText(raw, lang, { allowGrouping: false })
          : null
      if (
        parsed?.kind !== "valid" ||
        !/^\+?\d{1,12}(?:\.\d{0,2})?$/.test(parsed.value)
      ) {
        errors.add(key)
        continue
      }
      total += Math.round(Number(parsed.value) * 100)
    }
    return total
  }
  const assets = sum(groups.assets)
  const debts = sum(groups.debts)
  if (errors.size) return { errors, result: null }
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: number) => formatter.format(n / 100)
  return {
    errors,
    result: {
      assets: format(assets),
      debts: format(debts),
      net: format(assets - debts),
      negative: assets < debts,
    },
  }
}
