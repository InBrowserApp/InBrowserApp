import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  planned: "450",
  stop: "30",
  cycle: "30",
  total: "720",
  rejects: "36",
}
export type Field = keyof typeof example
const D = Decimal.clone({ precision: 100 })
type ErrorKey =
  | "number"
  | "tooLong"
  | "positive"
  | "whole"
  | "stopRange"
  | "tooMany"
  | "noRun"
  | "tooFast"

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return undefined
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
    if (key === "total" || key === "rejects") {
      if (n.isInteger() && n.gte(0)) return n.abs()
      errors[key] = "whole"
    } else if (key === "stop") {
      if (n.gte(0)) return n.abs()
      errors[key] = "stopRange"
    } else {
      if (n.gt(0)) return n
      errors[key] = "positive"
    }
    return undefined
  }
  const planned = read("planned"),
    stop = read("stop"),
    cycle = read("cycle"),
    total = read("total"),
    rejects = read("rejects")
  if (stop && planned && stop.gt(planned)) errors.stop = "stopRange"
  if (rejects && total && rejects.gt(total)) errors.rejects = "tooMany"
  if (
    !planned ||
    !stop ||
    !cycle ||
    !total ||
    !rejects ||
    errors.stop ||
    errors.rejects
  )
    return { errors }

  // Compare seconds before division so exact 100% runs stay valid.
  const plannedSeconds = planned.times(60)
  const run = plannedSeconds.minus(stop.times(60))
  const ideal = cycle.times(total)
  if (ideal.gt(run)) {
    if (run.isZero()) errors.stop = "noRun"
    else errors.cycle = "tooFast"
    return { errors }
  }
  const good = total.minus(rejects)
  const productive = cycle.times(good)
  return {
    errors,
    result: {
      score: productive.div(plannedSeconds),
      availability: run.div(plannedSeconds),
      performance: run.isZero() ? undefined : ideal.div(run),
      quality: total.isZero() ? undefined : good.div(total),
      good,
      run: run.div(60),
      planned,
      minutes: {
        productive: productive.div(60),
        downtime: stop,
        speed: run.minus(ideal).div(60),
        defects: cycle.times(rejects).div(60),
      },
    },
  }
}
