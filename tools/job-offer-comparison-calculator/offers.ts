import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const fields = [
  "base",
  "bonus",
  "equity",
  "benefits",
  "costs",
  "signing",
] as const
export const sides = ["a", "b"] as const
type Field = (typeof fields)[number]
type Offer = Record<Field, string>
export type Offers = Record<(typeof sides)[number], Offer>

const empty = {
  base: "",
  bonus: "",
  equity: "",
  benefits: "",
  costs: "",
  signing: "",
}
export const blank: Offers = { a: empty, b: empty }
export const example: Offers = {
  a: {
    ...empty,
    base: "80000",
    bonus: "4000",
    benefits: "6000",
    costs: "1000",
  },
  b: {
    base: "84000",
    bonus: "2000",
    equity: "1000",
    benefits: "4000",
    costs: "4000",
    signing: "5000",
  },
}

function amount(raw: string, lang: string) {
  if (raw.length > 24) return
  let text = raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (/\s/.test(text)) {
    const group = new Intl.NumberFormat(lang)
      .formatToParts(12345)
      .find((part) => part.type === "group")!.value
    if (!group.trim() || lang === "es")
      text = text.replace(/[ \u00a0\u202f]/g, group)
  }
  // A fractional amount like 0,125 must never become 125.
  const parsed = parseDecimalText(text, lang, {
    allowGrouping: !/^\+?[0٠०๐]/u.test(text),
  })
  if (
    parsed.kind === "valid" &&
    /^\+?\d{1,12}(?:\.\d{0,2})?$/.test(parsed.value)
  )
    return new Decimal(parsed.value)
  return undefined
}

export function calculate(input: Offers, lang: string) {
  const errors = new Set<string>()
  function evaluate(side: (typeof sides)[number]) {
    const offer = input[side]
    const values = {} as Record<Field, Decimal>
    for (const k of fields) {
      const parsed = amount(offer[k].trim() || "0", lang)
      if (!parsed) errors.add(side + k)
      else values[k] = parsed
    }
    if (!offer.base.trim() || errors.size) return
    const compensation = values.base
      .plus(values.bonus)
      .plus(values.equity)
      .plus(values.benefits)
    const recurring = compensation.minus(values.costs)
    return {
      base: values.base,
      compensation,
      recurring,
      first: recurring.plus(values.signing),
    }
  }
  const a = evaluate("a")
  const b = evaluate("b")
  if (!a || !b) return { errors }
  const match = Decimal.max(0, b.base.plus(a.recurring).minus(b.recurring))
  return { errors, result: { a, b, match } }
}
