import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const example = { start: "08:15", target: "8", worked: "", pause: "30" }
export const blank = { start: "", target: "", worked: "", pause: "" }
export type Field = keyof typeof example

function minutes(raw: string, lang: string, isBreak = false) {
  const value = raw.trim()
  if (value.length > 24 || /e/i.test(value)) return
  const text = value
    .replace(/[０-９：，．]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (c) =>
      String(
        c.charCodeAt(0) -
          (c <= "٩" ? 0x660 : c <= "۹" ? 0x6f0 : c <= "९" ? 0x966 : 0xe50)
      )
    )
  if (!text) return new D(0)
  const parts = /^(\d{1,3}):([0-5]\d)$/.exec(text)
  if (parts && !isBreak) return new D(Number(parts[1]) * 60 + Number(parts[2]))
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind === "valid") return new D(parsed.value).mul(isBreak ? 1 : 60)
  return
}

export function duration(n: number) {
  return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0")
}

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<
      Field,
      "invalidHours" | "invalidTarget" | "invalidWorked" | "invalidBreak"
    >
  > = {}
  const target = minutes(input.target, lang)
  const worked = minutes(input.worked, lang)
  const pause = minutes(input.pause, lang, true)
  if (!target) errors.target = "invalidHours"
  else if (input.target.trim() && (target.lte(0) || target.gt(168 * 60)))
    errors.target = "invalidTarget"
  if (!worked) errors.worked = "invalidHours"
  else if (worked.lt(0) || worked.gt(168 * 60)) errors.worked = "invalidWorked"
  if (!pause || !pause.isInteger() || pause.lt(0) || pause.gte(1440))
    errors.pause = "invalidBreak"
  if (Object.keys(errors).length) return { errors }
  if (!input.start || !input.target.trim())
    return { errors, notice: "missing" as const }
  const diff = target!.minus(worked!)
  if (diff.lte(0)) return { errors, notice: "met" as const }
  const remaining = diff.ceil().toNumber()
  const span = remaining + pause!.toNumber()
  const rounded = !diff.isInteger()
  if (span > 1440)
    return { errors, notice: "long" as const, remaining, rounded }
  // Native time inputs provide HH:mm. Anchor in UTC for wall-clock arithmetic.
  const end =
    Number(input.start.slice(0, 2)) * 60 + Number(input.start.slice(3)) + span
  const clock = new Intl.DateTimeFormat(lang, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(end * 60000))
  return { errors, remaining, rounded, span, clock, next: end >= 1440 }
}
