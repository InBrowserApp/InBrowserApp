import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  people: "8",
  rate: "60",
  minutes: "45",
  meetings: "48",
  shorter: "30",
}
export type Field = keyof typeof example
const D = Decimal.clone({ precision: 100 })
type ErrorKey = "tooLong" | "number" | "positive" | "whole" | "range"

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return key === "meetings" ? new D(1) : undefined
    if (raw.length > 24) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "people" || key === "meetings") {
      if (n.isInteger() && n.gt(0)) return n
      errors[key] = "whole"
    } else if (key === "shorter") {
      if (n.gte(0)) return n.abs()
      errors[key] = "range"
    } else {
      if (n.gt(0)) return n
      errors[key] = "positive"
    }
    return undefined
  }
  const people = read("people"),
    rate = read("rate"),
    minutes = read("minutes"),
    meetings = read("meetings"),
    shorter = read("shorter")
  if (shorter && minutes && shorter.gte(minutes)) errors.shorter = "range"
  if (!people || !rate || !minutes) return { errors }
  // Multiply in person-minutes before dividing so repeating hours never affect money.
  const perMeeting = people.times(minutes)
  const total = meetings?.times(perMeeting)
  const revised =
    meetings && shorter && !errors.shorter
      ? people.times(shorter).times(meetings)
      : undefined
  const saved = total && revised ? total.minus(revised) : undefined
  return {
    errors,
    result: {
      cost: perMeeting.times(rate).div(60),
      hours: perMeeting.div(60),
      seriesCost: meetings?.gt(1) ? total?.times(rate).div(60) : undefined,
      seriesHours: meetings?.gt(1) ? total?.div(60) : undefined,
      newCost: revised?.times(rate).div(60),
      savedHours: saved?.div(60),
      savedCost: saved?.times(rate).div(60),
    },
  }
}
