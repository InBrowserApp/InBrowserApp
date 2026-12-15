import { parseNumber } from "@workspace/localized-number"

export const fields = ["current", "target", "weight"] as const
export type Field = (typeof fields)[number]

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "weightError">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return null
    const text = raw
      .replace(/\p{Bidi_Control}/gu, "")
      .replace(/[０-９．，％＋－]/g, (ch) => ch.normalize("NFKC"))
      .replace(/^[%٪]|[%٪]$/u, "")
      .trim()
    // Check the original decimal places before locale parsing can turn 0,050 into 50.
    const parsed = parseNumber(text, lang)
    if (
      parsed.kind === "valid" &&
      /^\+?\p{Nd}*(?:[.,٫]\p{Nd}{0,2})?$/u.test(text)
    ) {
      const value = parsed.value
      if (value <= 100 && (key !== "weight" || value > 0))
        return Math.round(value * 100)
    }
    errors[key] = key === "weight" ? "weightError" : "invalid"
    return null
  }
  const current = read("current"),
    target = read("target"),
    weight = read("weight")
  if (current === null || target === null || weight === null)
    return { errors, result: null }
  // Inputs are hundredths of a percent. Keep both sides in the same integer
  // units until division so an exact cutoff is never rounded up by mistake.
  const scale = 10000
  const zero = current * (scale - weight)
  const full = zero + scale * weight
  const needed = Math.max(0, Math.ceil((target * scale - zero) / weight))
  const format = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 6,
  })
  return {
    errors,
    result: {
      zero: format.format(zero / scale ** 2),
      full: format.format(full / scale ** 2),
      required: needed > scale ? null : format.format(needed / scale),
      met: needed === 0,
    },
  }
}
