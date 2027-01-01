import { parseDecimalText } from "@workspace/localized-number"

export function read(raw: string, lang: string) {
  if (raw.trim().length > 32) return null
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || !/^\d+(?:\.\d*)?$/.test(parsed.value))
    return null
  const digits = parsed.value.replace(".", "")
  if (raw.replace(/[^\p{Nd}]/gu, "").length > 12) return null
  return {
    digits: BigInt(digits).toString(),
    places: parsed.value.split(".")[1]?.length ?? 0,
  }
}

type Factor = NonNullable<ReturnType<typeof read>>
export function multiply(first: Factor, second: Factor, lang: string) {
  const multiplicand = Array.from(first.digits).reverse()
  const rows = Array.from(second.digits)
    .reverse()
    .map((d, shift) => {
      const digit = Number(d)
      let carry = 0
      const steps = multiplicand.map((x, i) => {
        const incoming = carry
        const total = Number(x) * digit + incoming
        carry = i === first.digits.length - 1 ? 0 : Math.floor(total / 10)
        return {
          x,
          incoming,
          total,
          carry,
          write: carry ? total % 10 : total,
        }
      })
      const subtotal = String(Number(first.digits) * digit)
      const zeros = "0".repeat(shift)
      return {
        digit,
        steps,
        subtotal,
        zeros,
        value: subtotal === "0" ? "0" : subtotal + zeros,
      }
    })
  const whole = rows
    .reduce((sum, row) => sum + BigInt(row.value), 0n)
    .toString()
  const places = first.places + second.places
  const padded = whole.padStart(places + 1, "0")
  const answer = places
    ? padded.slice(0, -places) + "." + padded.slice(-places)
    : whole
  const separator = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((p) => p.type === "decimal")!.value
  return {
    first,
    second,
    rows,
    whole,
    places,
    answer: answer
      .replace(/(\.\d*?)0+$/, "$1")
      .replace(/\.$/, "")
      .replace(".", separator),
  }
}
