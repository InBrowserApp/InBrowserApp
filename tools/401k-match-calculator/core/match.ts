import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const baseFields = ["pay", "rate", "match", "first"] as const
export const secondFields = ["match2", "next"] as const
export function activeFields(tiered: boolean) {
  return tiered ? [...baseFields, ...secondFields] : baseFields
}
type Field = (typeof baseFields)[number] | (typeof secondFields)[number]
export type Entries = Record<Field, string> & { tiered: boolean }
export const example: Entries = {
  pay: "60000",
  rate: "4",
  match: "50",
  first: "6",
  tiered: false,
  match2: "",
  next: "",
}
const rules = {
  pay: "badPay",
  rate: "badRate",
  match: "badMatch",
  match2: "badMatch",
  first: "badBand",
  next: "badBand",
} as const
type ErrorKey = (typeof rules)[Field] | "tooWide"

export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of activeFields(input.tiered)) {
    let raw = input[key].trim()
    if (!raw) continue
    if (key === "pay" && /\s/.test(raw)) {
      const group = new Intl.NumberFormat(lang)
        .formatToParts(12345)
        .find((part) => part.type === "group")!.value
      if (!group.trim()) raw = raw.replace(/[ \u00a0\u202f]/g, group)
    }
    const parsed =
      raw.length > 24
        ? null
        : parseDecimalText(raw, lang, {
            allowGrouping: key === "pay" && !/^\+?[0٠०๐]/u.test(raw),
          })
    const value =
      parsed?.kind === "valid" && /^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value)
        ? new Decimal(parsed.value)
        : null
    const max =
      key === "pay" ? 999999999.99 : rules[key] === "badMatch" ? 1000 : 100
    if (!value || value.gt(max) || (key !== "rate" && value.isZero()))
      errors[key] = rules[key]
    else values[key] = value
  }
  const { pay, rate, match, first, match2, next } = values
  if (first && next && first.plus(next).gt(100)) errors.next = "tooWide"
  if (
    !pay ||
    !rate ||
    !match ||
    !first ||
    errors.next ||
    (input.tiered && (!match2 || !next))
  )
    return { errors }

  const threshold = first.plus(next ?? 0)
  const employerAt = (percent: Decimal) => {
    const eligible = Decimal.min(percent, threshold)
    const firstSlice = Decimal.min(eligible, first)
    const secondSlice = eligible.minus(firstSlice)
    const weighted = firstSlice
      .times(match)
      .plus(secondSlice.times(match2 ?? 0))
    return pay.times(weighted).div(10000).toDecimalPlaces(2)
  }
  const employee = pay.times(rate).div(100).toDecimalPlaces(2)
  const employer = employerAt(rate)
  const maximum = employerAt(threshold)
  const target = pay.times(threshold).div(100).toDecimalPlaces(2)
  return {
    errors,
    result: {
      employer: employer.toNumber(),
      employee: employee.toNumber(),
      combined: employee.plus(employer).toNumber(),
      maximum: maximum.toNumber(),
      unused: maximum.minus(employer).toNumber(),
      threshold: threshold.div(100).toNumber(),
      extra: Decimal.max(0, target.minus(employee)).toNumber(),
    },
  }
}
