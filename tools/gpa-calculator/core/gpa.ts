import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const grades = {
  "A+": 4,
  A: 4,
  "A-": 3.7,
  "B+": 3.3,
  B: 3,
  "B-": 2.7,
  "C+": 2.3,
  C: 2,
  "C-": 1.7,
  "D+": 1.3,
  D: 1,
  "D-": 0.7,
  F: 0,
}
export type Course = { grade: keyof typeof grades; credits: string }
export type Previous = { gpa: string; credits: string }

export function calculate(
  courses: readonly Course[],
  previous: Previous,
  lang: string
) {
  function read(text: string, gpa = false) {
    const raw = text.trim()
    if (!raw) return
    if (raw.length > 10 || /[eE]/.test(raw)) return null
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed.kind !== "valid") return null
    const number = new Decimal(parsed.value)
    if (gpa)
      return number.gte(0) && number.lte(4) && number.dp() <= 4 ? number : null
    return number.gt(0) && number.dp() <= 2 ? number : null
  }
  const credits = courses.map((c) => read(c.credits))
  const priorCredits = read(previous.credits)
  const priorGpa = read(previous.gpa, true)
  const errors = {
    rows: credits.map((c) => c === null),
    priorCredits: priorCredits === null,
    priorGpa: priorGpa === null,
    pair: (priorCredits === undefined) !== (priorGpa === undefined),
  }
  let total = new Decimal(0)
  let points = new Decimal(0)
  for (const [i, credit] of credits.entries()) {
    if (!credit) return { errors, result: null }
    total = total.plus(credit)
    points = points.plus(credit.times(grades[courses[i]!.grade]))
  }
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const average = (sum: Decimal, count: Decimal) =>
    sum.div(count).toDecimalPlaces(2).toNumber().toLocaleString(lang, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  return {
    errors,
    result: {
      semester: average(points, total),
      cumulative:
        priorGpa && priorCredits
          ? average(
              points.plus(priorGpa.times(priorCredits)),
              total.plus(priorCredits)
            )
          : undefined,
      total: format.format(total.toNumber()),
      points: format.format(points.toNumber()),
    },
  }
}
