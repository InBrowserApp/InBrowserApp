import { parseDecimalText } from "@workspace/localized-number"
export const methods = ["straight", "double", "sum"] as const
export type Method = (typeof methods)[number]
export const fields = ["cost", "residual", "years"] as const
export type Inputs = Record<(typeof fields)[number], string>

function read(raw: string, lang: string, places: number) {
  const text = raw.trim()
  if (!text) return undefined
  if (text.length > 32 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const [whole, fraction = ""] = parsed.value.replace(/^\+/, "").split(".")
  if (whole!.startsWith("-") || whole!.length > 12 || fraction.length > places)
    return null
  return BigInt(whole + fraction.padEnd(places, "0"))
}

function rounded(value: bigint, divisor: bigint) {
  return (value + divisor / 2n) / divisor
}

export function calculate(input: Inputs, method: Method, lang: string) {
  const cost = read(input.cost, lang, 2)
  const residual = read(input.residual, lang, 2)
  const years = read(input.years, lang, 0)
  const errors: Partial<
    Record<keyof Inputs, "amountError" | "zero" | "yearsError" | "tooHigh">
  > = {}
  if (cost === null) errors.cost = "amountError"
  if (cost === 0n) errors.cost = "zero"
  if (residual === null) errors.residual = "amountError"
  if (cost && residual && residual > cost) errors.residual = "tooHigh"
  if (years !== undefined && (years === null || years < 1n || years > 100n))
    errors.years = "yearsError"
  if (!cost || residual == null || !years || Object.keys(errors).length)
    return { errors, result: null }

  const total = cost - residual
  const rows = []
  let book = cost
  let linearBase = total
  let linearYears = years
  let declining = method === "double"
  for (let left = years; left > 0n; left--) {
    const opening = book
    if (declining && 2n * opening * left < (opening - residual) * years) {
      declining = false
      linearBase = opening - residual
      linearYears = left
    }
    if (declining) {
      const next = opening - rounded(2n * opening, years)
      book = next < residual ? residual : next
    } else if (method === "sum") {
      // Round cumulative charges, so each row reconciles even for indivisible cents.
      const weights = years * (years + 1n)
      book = cost - rounded(total * (weights - left * (left - 1n)), weights)
    } else {
      book =
        residual +
        linearBase -
        rounded(linearBase * (linearYears - left + 1n), linearYears)
    }
    rows.push({ expense: opening - book, accumulated: cost - book, book })
  }
  return { errors, result: { total, rows } }
}
