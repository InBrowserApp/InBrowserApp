import { parseDecimalText } from "@workspace/localized-number"

export const maxCount = 999_999_999
export const groups = ["promoters", "passives", "detractors"] as const
type Group = (typeof groups)[number]
export type Counts = Record<Group, string>
export const ranges = { promoters: "9–10", passives: "7–8", detractors: "0–6" }

function integer(raw: string, lang: string, allowGrouping = true) {
  if (/^\d+$/.test(raw)) return Number(raw)
  const parsed = parseDecimalText(raw, lang, { allowGrouping })
  if (parsed.kind === "valid" && /^\d+$/.test(parsed.value))
    return Number(parsed.value)
  return undefined
}

export function calculate(input: Counts | string, lang: string) {
  const counts = { promoters: 0, passives: 0, detractors: 0 }
  const errors: Group[] = []
  if (typeof input === "string") {
    for (const [token] of input.matchAll(/\S+/gu)) {
      const n = integer(token, lang, false)
      if (n === undefined || n > 10)
        return { errors, badRating: token.slice(0, 30) }
      counts[n >= 9 ? "promoters" : n >= 7 ? "passives" : "detractors"]++
    }
  } else {
    for (const key of groups) {
      const text = input[key].trim()
      if (!text) continue
      const n = integer(text, lang)
      if (n === undefined || n > maxCount) errors.push(key)
      else counts[key] = n
    }
  }
  const total = counts.promoters + counts.passives + counts.detractors
  if (errors.length || !total) return { errors }
  const delta = counts.promoters - counts.detractors
  const rounded = Math.round((100 * Math.abs(delta)) / total)
  return {
    errors,
    result: { counts, total, score: delta < 0 && rounded ? -rounded : rounded },
  }
}
