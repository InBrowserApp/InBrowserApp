import { parseUnsignedQuantity } from "@workspace/fraction-math"

export type Unit = "in" | "cm"
export const fields = ["bolt", "width", "length", "count", "shrink"] as const
type Field = (typeof fields)[number]
export type Input = Record<Field, string>
type Problem = "dimension" | "quantity" | "percent"

export function example(unit: Unit): Input {
  return unit === "in"
    ? { bolt: "44", width: "12", length: "10", count: "10", shrink: "0" }
    : { bolt: "110", width: "30", length: "25", count: "10", shrink: "0" }
}

// Dimensions are thousandths of the selected unit. Retention is in per mille.
function layout(
  bolt: number,
  width: number,
  length: number,
  count: number,
  retained: number,
  unit: Unit
) {
  const across = Math.floor((bolt * retained) / (width * 1000))
  if (!across) return null
  const rows = Math.ceil(count / across)
  const used = rows * length
  // Round once, directly to eighths of a yard (4.5 in) or tenths of a meter.
  const step = unit === "in" ? 4500 : 10000
  const steps = Math.ceil((used * 1000) / (retained * step))
  return {
    across,
    rows,
    used: used / 1000,
    buy: steps / (unit === "in" ? 8 : 10),
  }
}

export function calculate(input: Input, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, Problem>> = {}
  function read(key: Field, scale: bigint, max: number, problem: Problem) {
    const raw = input[key].trim()
    if (!raw) return key === "shrink" ? 0 : undefined
    const parsed =
      raw.length <= 32
        ? parseUnsignedQuantity(
            key === "shrink" ? raw.replace(/^[%٪％]|[%٪％]$/, "") : raw,
            lang
          )
        : null
    if (parsed?.kind === "valid") {
      const { numerator, denominator } = parsed.value
      const scaled = numerator * scale
      if (scaled % denominator === 0n) {
        const n = Number(scaled / denominator)
        if (n <= max && (n > 0 || key === "shrink")) return n
      }
    }
    errors[key] = problem
    return undefined
  }
  const bolt = read("bolt", 1000n, 9999000, "dimension")
  const width = read("width", 1000n, 9999000, "dimension")
  const length = read("length", 1000n, 9999000, "dimension")
  const count = read("count", 1n, 9999, "quantity")
  const shrink = read("shrink", 10n, 500, "percent")
  if (!bolt || !width || !length || !count || shrink === undefined)
    return { errors }
  const retained = 1000 - shrink
  return {
    errors,
    result: {
      size: {
        bolt: bolt / 1000,
        shrink: shrink / 10,
        width: width / 1000,
        length: length / 1000,
        count,
      },
      usable: (bolt * retained) / 1000000,
      straight: layout(bolt, width, length, count, retained, unit),
      rotated: layout(bolt, length, width, count, retained, unit),
    },
  }
}
