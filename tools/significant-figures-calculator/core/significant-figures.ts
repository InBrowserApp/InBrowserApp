import { parseDecimalText } from "@workspace/localized-number"

type RoundingRule = "halfUp" | "halfEven"

type SignificantNumber = {
  digits: string
  exponent: bigint
  count: number
  negative: boolean
}

function readSignificantNumber(raw: string, lang: string) {
  const parsed = parseDecimalText(raw.replaceAll("−", "-"), lang, {
    allowOutOfRange: true,
  })
  if (parsed.kind !== "valid") return parsed

  const negative = parsed.value.startsWith("-")
  const unsigned = parsed.value.replace(/^[+-]/, "")
  const [coefficient = "", power] = unsigned.split(/[eE]/)
  const [integer = "", fraction] = coefficient.split(".")
  const all = integer + (fraction ?? "")
  const digits = all.replace(/^0+/, "")
  const count = digits
    ? power === undefined && fraction === undefined
      ? digits.replace(/0+$/, "").length
      : digits.length
    : Math.max(1, fraction?.length ?? 0)
  const exponent =
    BigInt(power ?? "0") + BigInt(digits.length - (fraction?.length ?? 0) - 1)
  return {
    kind: "valid" as const,
    value: { digits, exponent, count, negative },
  }
}

function roundSignificantFigures(
  number: SignificantNumber,
  target: number,
  rule: RoundingRule
) {
  if (number.digits === "") {
    return { value: target === 1 ? "0" : `0.${"0".repeat(target)}` }
  }

  const { digits } = number
  let exponent = number.exponent
  let kept = digits.slice(0, target).padEnd(target, "0")
  const next = digits[target] ?? "0"
  const shouldRoundUp =
    next > "5" ||
    (next === "5" &&
      (rule === "halfUp" ||
        /[1-9]/.test(digits.slice(target + 1)) ||
        Number(kept.at(-1)) % 2 === 1))
  if (shouldRoundUp) {
    kept = (BigInt(kept) + 1n).toString()
    if (kept.length > target) {
      kept = kept.slice(0, target)
      exponent++
    }
  }

  const sign = number.negative ? "-" : ""
  const coefficient = target === 1 ? kept : `${kept[0]}.${kept.slice(1)}`
  const scientific = `${sign}${coefficient}e${exponent < 0n ? "" : "+"}${exponent}`
  if (exponent < -12n || exponent > 30n) return { value: scientific }

  const point = Number(exponent) + 1
  if (point >= kept.length && kept.endsWith("0")) {
    return { value: scientific }
  }

  const decimal =
    point <= 0
      ? `0.${"0".repeat(-point)}${kept}`
      : point >= kept.length
        ? kept.padEnd(point, "0")
        : `${kept.slice(0, point)}.${kept.slice(point)}`
  return { value: sign + decimal, scientific }
}

export { readSignificantNumber, roundSignificantFigures }
export type { RoundingRule }
