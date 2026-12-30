import { fixed, moneyFormatter, rounded } from "@workspace/cash-flows"

export const counts = ["people", "days", "nights"] as const
export const basis = {
  fares: "each",
  stay: "night",
  food: "daily",
  local: "sharedDaily",
  activities: "each",
  other: "shared",
} as const
export const costs = Object.keys(basis) as (keyof typeof basis)[]
export const initial = {
  people: "2",
  days: "4",
  nights: "3",
  fares: "",
  stay: "",
  food: "",
  local: "",
  activities: "",
  other: "",
  buffer: "",
  limit: "",
}
export const example = {
  ...initial,
  fares: "150",
  stay: "100",
  food: "25",
  local: "20",
  activities: "40",
  other: "40",
  buffer: "10",
  limit: "1200",
}
export type Field = keyof typeof initial
type Problem = "positive" | "nightError" | "noNights" | "invalid" | "percent"

export function calculate(input: typeof initial, lang: string) {
  const errors: Partial<Record<Field, Problem>> = {}
  function read(k: Field, places: number) {
    const value = input[k].trim()
    if (value.length > 32) return null
    return fixed(
      value
        .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
        .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
      lang,
      places
    )
  }
  const people = read("people", 0)
  const days = read("days", 0)
  const nights = read("nights", 0)
  if (people === null || people < 1n || people > 9999n)
    errors.people = "positive"
  if (days === null || days < 1n || days > 9999n) errors.days = "positive"
  if (
    nights === null ||
    nights < 0n ||
    (days !== null && !errors.days && nights > days)
  )
    errors.nights = "nightError"
  function amount(k: Field) {
    if (!input[k].trim()) return 0n
    const n = read(k, 2)
    if (n === null || n < 0n) errors[k] = k === "buffer" ? "percent" : "invalid"
    return n ?? 0n
  }
  const buffer = amount("buffer")
  if (buffer > 10000n) errors.buffer = "percent"
  const limit = amount("limit")
  const fares = amount("fares"),
    stay = amount("stay"),
    food = amount("food"),
    local = amount("local"),
    activities = amount("activities"),
    other = amount("other")
  if (nights === 0n && stay > 0n) errors.stay = "noNights"
  if (
    people === null ||
    days === null ||
    nights === null ||
    Object.keys(errors).length ||
    !costs.some((k) => input[k].trim())
  )
    return { errors, result: null }
  const amounts = {
    fares: fares * people,
    stay: stay * nights,
    food: food * people * days,
    local: local * days,
    activities: activities * people,
    other,
  }
  const subtotal = Object.values(amounts).reduce((a, b) => a + b)
  const reserve = rounded(subtotal * buffer, 10000n)
  const total = subtotal + reserve
  const money = moneyFormatter(lang)
  const balance = input.limit.trim()
    ? {
        key: limit >= total ? ("left" as const) : ("over" as const),
        value: money(limit >= total ? limit - total : total - limit),
      }
    : null
  return {
    errors,
    result: {
      total: money(total),
      person: money(rounded(total, people)),
      average: money(rounded(total, people * days)),
      balance,
      breakdown: [
        ...costs.map((key) => ({ key, value: money(amounts[key]) })),
        { key: "subtotal" as const, value: money(subtotal) },
        { key: "reserve" as const, value: money(reserve) },
      ],
    },
  }
}
