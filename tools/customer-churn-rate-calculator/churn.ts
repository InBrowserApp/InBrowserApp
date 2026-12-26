import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<"start" | "lost" | "end" | "added", string>
export const maxCount = 999_999_999
type ErrorKey = "invalid" | "tooMany" | "tooNew" | "tooFew"

export function calculate(inputs: Inputs, balance: boolean, lang: string) {
  const errors: Partial<Record<keyof Inputs, ErrorKey>> = {}
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  const group = new Intl.NumberFormat(lang)
    .formatToParts(maxCount)
    .find((part) => part.type === "group")!.value
  function read(key: keyof Inputs) {
    const text = inputs[key]
    const parsed = parseDecimalText(
      group.trim() ? text : text.replace(/[ \u00a0\u202f]/g, group),
      locale
    )
    if (parsed.kind === "empty") return
    if (parsed.kind === "valid" && /^\d+$/.test(parsed.value)) {
      const count = Number(parsed.value)
      if (count <= maxCount && (key !== "start" || count > 0)) return count
    }
    errors[key] = "invalid"
    return undefined
  }
  const start = read("start")
  let lost
  if (balance) {
    const end = read("end")
    const added = read("added")
    if (end === undefined || added === undefined) return { errors }
    if (added > end) errors.added = "tooNew"
    else if (start) {
      lost = start - (end - added)
      if (lost < 0) errors.added = "tooFew"
    }
  } else {
    lost = read("lost")
    if (start && lost !== undefined && lost > start) errors.lost = "tooMany"
  }
  if (!start || lost === undefined || Object.keys(errors).length)
    return { errors }

  const kept = start - lost
  // Keep a single loss or retention visible even for very large groups.
  const small = Math.min(kept, lost) / start
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: small > 0 && small < 0.0001 ? 8 : 2,
  })
  return {
    errors,
    result: {
      churn: percent.format(lost / start),
      retention: percent.format(kept / start),
      lost: lost.toLocaleString(lang),
      kept: kept.toLocaleString(lang),
    },
  }
}
