import { parseDecimalText } from "@workspace/localized-number"
import {
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"

export const intervals = {
  monthly: { perYear: 12, unit: "month", step: 1 },
  biweekly: { perYear: 26, unit: "week", step: 2 },
  weekly: { perYear: 52, unit: "week", step: 1 },
}
export const initial = {
  goal: "",
  start: "",
  amount: "",
  frequency: "monthly" as keyof typeof intervals,
  date: "",
  rate: "",
}
export const example = {
  ...initial,
  goal: "2300",
  start: "1000",
  amount: "300",
  date: "2027-01-31",
}
type Input = typeof initial
type Errors = Partial<
  Record<keyof Input, "moneyError" | "goalError" | "rateError" | "dateError">
>

function due(start: Date, frequency: Input["frequency"], periods: number) {
  const { unit, step } = intervals[frequency]
  if (unit === "week") return shiftCalendarDays(start, periods * step * 7)
  const end = new Date(start)
  end.setUTCMonth(start.getUTCMonth() + periods + 1, 0)
  end.setUTCDate(Math.min(start.getUTCDate(), end.getUTCDate()))
  return end.getUTCFullYear() > 9999 ? null : end
}

export function calculate(input: Input, lang: string) {
  const errors: Errors = {}
  const group = new Intl.NumberFormat(lang)
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  function read(key: "goal" | "amount" | "start" | "rate") {
    const text = input[key]
      .trim()
      .replace(/[０-９，．]/g, (c) => c.normalize("NFKC"))
    if (!text) return 0n
    const rate = key === "rate"
    const parsed =
      text.length <= 48 &&
      parseDecimalText(text.replace(/[ \u00a0\u202f]/g, group), lang, {
        allowGrouping: !rate,
      })
    if (
      parsed &&
      parsed.kind === "valid" &&
      /^\+?\d+(\.\d*)?$/.test(parsed.value)
    ) {
      const [whole, fraction = ""] = parsed.value.split(".")
      const places = rate ? 4 : 2
      if (fraction.length <= places) {
        const value = BigInt(whole + fraction.padEnd(places, "0"))
        if (value <= (rate ? 1_000_000n : 99_999_999_999_999n)) return value
      }
    }
    errors[key] = rate ? "rateError" : "moneyError"
    return 0n
  }
  const goal = read("goal"),
    start = read("start"),
    amount = read("amount"),
    rate = read("rate")
  const date = parseISODateInput(input.date)
  if (!date) errors.date = "dateError"
  if (input.goal.trim() && !goal && !errors.goal) errors.goal = "goalError"
  if (
    !date ||
    !goal ||
    Object.keys(errors).length ||
    (!input.amount.trim() && start < goal)
  )
    return { errors }

  const { perYear } = intervals[input.frequency]
  // One percent is 10,000 rate units. Round each credit to the nearest cent.
  const scale = BigInt(perYear) * 1_000_000n
  let balance = start,
    interest = 0n,
    last = 0n,
    periods = 0
  while (balance < goal) {
    if (periods === 100 * perYear) return { errors, warning: "limit" as const }
    const credit = (balance * rate + scale / 2n) / scale
    if (!credit && !amount) return { errors, warning: "stalled" as const }
    interest += credit
    balance += credit
    const gap = goal - balance
    last = gap <= 0n ? 0n : gap < amount ? gap : amount
    balance += last
    periods++
  }
  const end = due(date, input.frequency, periods)
  if (!end) return { errors, warning: "dateLimit" as const }
  return {
    errors,
    plan: {
      date: toISODate(end),
      periods,
      gap: goal > start ? goal - start : 0n,
      total: balance - start - interest,
      interest,
      last,
      balance,
    },
  }
}
