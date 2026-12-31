import { parseISODateInput, toISODate } from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export const intervals = { monthly: 1, quarterly: 3, annually: 12 }
export const initial = {
  units: "",
  start: "",
  term: "48",
  cliff: "12",
  frequency: "monthly" as keyof typeof intervals,
  asOf: "",
}
export const example = {
  ...initial,
  units: "4800",
  start: "2025-01-31",
  asOf: "2026-04-30",
}
type Input = typeof initial
type Row = { date: string; amount: number; total: number }
type Errors = Partial<
  Record<keyof Input, "unitError" | "dateError" | "termError" | "cliffError">
>

function anniversary(start: Date, months: number) {
  const date = new Date(start)
  date.setUTCMonth(start.getUTCMonth() + months + 1, 0)
  date.setUTCDate(Math.min(start.getUTCDate(), date.getUTCDate()))
  return date
}

export function calculate(input: Input, lang: string) {
  const group = new Intl.NumberFormat(lang)
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  function whole(raw: string) {
    const text = raw.trim()
    if (text.length > 32) return NaN
    const normalized = text.replace(/[０-９，．]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      group.trim() ? normalized : normalized.replace(/[ \u00a0\u202f]/g, group),
      lang
    )
    return parsed.kind === "valid" && /^\d+$/.test(parsed.value)
      ? Number(parsed.value)
      : NaN
  }
  const asOf = input.asOf.trim()
  const units = whole(input.units)
  const term = whole(input.term)
  const cliff = whole(input.cliff)
  const start = parseISODateInput(input.start)
  const step = intervals[input.frequency]
  const errors: Errors = {}
  if (input.units.trim() && !(units >= 1 && units <= 1_000_000_000))
    errors.units = "unitError"
  if (!(term >= 1 && term <= 120)) errors.term = "termError"
  if (!(cliff >= 0 && cliff <= 120) || (!errors.term && cliff > term))
    errors.cliff = "cliffError"
  if (
    input.start &&
    (!start ||
      (!errors.term && anniversary(start, term).getUTCFullYear() > 9999))
  )
    errors.start = "dateError"
  if (!parseISODateInput(asOf)) errors.asOf = "dateError"
  if (!start || !units || Object.keys(errors).length) return { errors }
  const rows: Row[] = []
  let previous = 0,
    vested = 0
  for (
    let month = Math.min(cliff || step, term);
    ;
    month = Math.min(month + step, term)
  ) {
    const total = Math.floor((units * month) / term)
    if (total > previous) {
      const date = toISODate(anniversary(start, month))
      rows.push({ date, amount: total - previous, total })
      if (date <= asOf) vested = total
      previous = total
    }
    if (month === term) break
  }
  return {
    errors,
    plan: {
      units,
      vested,
      remaining: units - vested,
      rows,
      next: rows.find((row) => row.date > asOf),
    },
  }
}
