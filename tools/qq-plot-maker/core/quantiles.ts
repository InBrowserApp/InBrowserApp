import { parseDecimalText } from "@workspace/localized-number"
import { qnorm } from "lib-r-math.js"

export const example = { a: "2 3 4 5 6 7 8 9 15", b: "2 4 5 7 8 10" }
const scale = 10000

export function parse(raw: string, lang: string) {
  const limit = { kind: "limit" } as const
  if (raw.length > 50000) return limit
  const sorted: number[] = []
  // Nonbreaking spaces can group thousands. Keep them inside the token for validation.
  for (const value of raw.split(/[ \t\r\n\u2028\u2029\u3000;；؛]+/u)) {
    if (!value.trim()) continue
    if (sorted.length === 2000) return limit
    const parsed = parseDecimalText(value.replaceAll("−", "-"), lang, {
      allowGrouping: false,
    })
    if (
      parsed.kind !== "valid" ||
      !/^[-+]?(?:\d{1,7}(?:\.\d{0,4})?|\.\d{1,4})$/.test(parsed.value)
    )
      return { kind: "invalid", index: sorted.length + 1 } as const
    sorted.push(Math.round(Number(parsed.value) * scale) || 0)
  }
  if (sorted.length < 2) return { kind: "empty" } as const
  return { kind: "valid", sorted: sorted.sort((a, b) => a - b) } as const
}

// Type 7 interpolation. Keep the rank and the weighted sum integral until the final division.
function quantile(sorted: number[], numerator: number, denominator: number) {
  const rank = (sorted.length - 1) * numerator
  const low = Math.floor(rank / denominator)
  const fraction = rank % denominator
  const left = sorted[low]!
  const right = sorted[Math.ceil(rank / denominator)]!
  return (
    (left * (denominator - fraction) + right * fraction) / (denominator * scale)
  )
}

function bounds(low: number, high: number) {
  return low === high ? ([low - 1, high + 1] as const) : ([low, high] as const)
}

type Pair = {
  probability: number
  x: number
  y: number
  reference: number | null
}

export function compare(a: number[], b?: number[]) {
  const points: Pair[] = []
  if (b) {
    const last = Math.min(a.length, b.length) - 1
    for (let i = 0; i <= last; i++) {
      const x = quantile(a, i, last)
      points.push({
        probability: i / last,
        x,
        y: quantile(b, i, last),
        reference: x,
      })
    }
    const range = bounds(
      Math.min(a[0]!, b[0]!) / scale,
      Math.max(a.at(-1)!, b.at(-1)!) / scale
    )
    return {
      points,
      x: range,
      y: range,
      line: [range[0], range[0], range[1], range[1]] as const,
    }
  }
  const q1 = quantile(a, 1, 4)
  const q3 = quantile(a, 3, 4)
  const center = (q1 + q3) / 2
  const slope = (q3 - q1) / (2 * qnorm(0.75))
  const offset = a.length <= 10 ? 3 / 8 : 1 / 2
  for (const [i, value] of a.entries()) {
    const probability = (i + 1 - offset) / (a.length + 1 - 2 * offset)
    const x = qnorm(probability)
    points.push({
      probability,
      x,
      y: value / scale,
      reference: slope ? center + slope * x : null,
    })
  }
  const first = points[0]!
  const last = points.at(-1)!
  const x = [first.x, last.x] as const
  const y = bounds(first.y, last.y)
  // Clip the quartile line to the sample range so a long extrapolation cannot compress the plot.
  const line = slope
    ? ([
        Math.max(x[0], (y[0] - center) / slope),
        Math.max(y[0], first.reference!),
        Math.min(x[1], (y[1] - center) / slope),
        Math.min(y[1], last.reference!),
      ] as const)
    : null
  return { points, x, y, line }
}
export type Comparison = ReturnType<typeof compare>
