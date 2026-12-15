import { gcd } from "@workspace/fraction-math"
import { parseDecimalText } from "@workspace/localized-number"

export function dimension(text: string, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９]/g, (digit) => digit.normalize("NFKC")),
    lang
  )
  if (parsed.kind !== "valid" || !/^\+?\d+$/.test(parsed.value)) return null
  const value = BigInt(parsed.value)
  return value > 0n ? value : null
}

export function aspectRatio(width: bigint, height: bigint) {
  const divisor = gcd(width, height)
  return { width: width / divisor, height: height / divisor }
}

export function scaleSize(
  ratio: { width: bigint; height: bigint },
  fixed: "width" | "height",
  pixels: bigint
) {
  const other = fixed === "width" ? "height" : "width"
  const numerator = pixels * ratio[other]
  const denominator = ratio[fixed]
  // Round halves up without converting a potentially large product to a float.
  const nearest = (numerator + denominator / 2n) / denominator
  const derived = nearest || 1n
  return {
    width: fixed === "width" ? pixels : derived,
    height: fixed === "height" ? pixels : derived,
    rounded: numerator !== derived * denominator,
  }
}
