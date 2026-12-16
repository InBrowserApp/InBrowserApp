import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

// A whole note is four quarter-note beats. Dots multiply its length by 3/2,
// and triplets multiply it by 2/3. Round only the final duration.
const wholeNoteMsAtOneBpm = {
  straight: 240000,
  dotted: 360000,
  triplet: 160000,
}
export const variants = ["straight", "dotted", "triplet"] as const

export function timings(raw: string, lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const bpm = new Decimal(parsed.value)
  if (bpm.lt(1) || bpm.gt(999)) return null
  return [1, 2, 4, 8, 16, 32, 64].map((denominator) => ({
    note: `1/${denominator}`,
    times: variants.map((kind) =>
      new Decimal(wholeNoteMsAtOneBpm[kind])
        .div(bpm.times(denominator))
        .toDecimalPlaces(2)
        .toFixed()
    ),
  }))
}
