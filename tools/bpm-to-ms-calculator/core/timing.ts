import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

// Keep guard digits beyond the 64-character input for rounding to 0.01 ms.
const D = Decimal.clone({ precision: 80 })

// A whole note is four quarter-note beats. Dots multiply its length by 3/2,
// and triplets multiply it by 2/3. Round only the final duration.
const wholeNoteMsAtOneBpm = {
  straight: 240000,
  dotted: 360000,
  triplet: 160000,
}
export const variants = ["straight", "dotted", "triplet"] as const

export function timings(raw: string, lang: string) {
  if (raw.length > 64) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const bpm = new D(parsed.value)
  if (bpm.lt(1) || bpm.gt(999)) return null
  return [1, 2, 4, 8, 16, 32, 64].map((denominator) => {
    const divisor = bpm.times(denominator)
    return {
      note: `1/${denominator}`,
      times: variants.map((kind) =>
        new D(wholeNoteMsAtOneBpm[kind])
          .div(divisor)
          .toDecimalPlaces(2)
          .toFixed()
      ),
    }
  })
}
