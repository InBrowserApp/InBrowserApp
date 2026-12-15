import { parseDecimalText } from "@workspace/localized-number"

export type Input = { bill: string; people: string; rate: string; tax: string }
type Field = keyof Input

export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "taxError" | "peopleError">> =
    {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return key === "tax" ? 0n : null
    const text = raw
      .replace(/\p{Bidi_Control}/gu, "")
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    const value =
      key === "rate" ? text.replace(/^[%٪]|[%٪]$/u, "").trim() : text
    const parsed = parseDecimalText(value, lang)
    if (key === "people") {
      if (parsed.kind === "valid" && /^\p{Nd}{1,3}$/u.test(value)) {
        const n = BigInt(parsed.value)
        if (n >= 1n && n <= 100n) return n
      }
      errors.people = "peopleError"
    } else {
      if (
        parsed.kind === "valid" &&
        /^\p{Nd}{0,12}(?:[.,٫]\p{Nd}{0,2})?$/u.test(value)
      ) {
        const [whole, fraction = ""] = parsed.value.split(".")
        return BigInt(whole + fraction.padEnd(2, "0"))
      }
      errors[key] = "invalid"
    }
    return null
  }
  const bill = read("bill"),
    rate = read("rate"),
    tax = read("tax"),
    people = read("people")
  if (tax !== null && bill !== null && tax > bill) errors.tax = "taxError"
  if (bill === null || rate === null || tax === null || !people || errors.tax)
    return { errors, rate, result: null }
  // Both the bill and the percentage have two decimal places. Round the tip once.
  const base = bill - tax
  const tip = (base * rate + 5000n) / 10000n
  const total = bill + tip
  const each = total / people
  const extra = total % people
  return {
    errors,
    rate,
    result: { base, tip, total, people, each, extra, tax },
  }
}

export function moneyFormatter(lang: string) {
  // Intl accepts decimal strings without converting large totals to binary floats.
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format as (value: string | number) => string
  return (cents: bigint) =>
    format(String(cents / 100n) + "." + String(cents % 100n).padStart(2, "0"))
}
