import { parseDecimalText } from "@workspace/localized-number"

export const example =
  "21\t20\n24\t24\n28\t29\n35\t33\n39\t38\n42\t42\n51\t50\n54\t55\n62\t61\n74\t68"

const scale = 10000
const delimiter = /[\t;；؛]/

function read(cell: string, lang: string) {
  const raw = cell
    .replace("−", "-")
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^[-+]?\d{1,7}(?:\.\d{0,4})?$/.test(parsed.value)
  )
    return null
  return Math.round(Number(parsed.value) * scale) || 0
}

type Observation = {
  line: number
  a: number
  b: number
  mean: number
  difference: number
  outside: boolean
}

export function analyze(text: string, lang: string, reverse: boolean) {
  if (text.length > 100000) return { error: "limit" } as const
  const points: Observation[] = []
  let sum = 0n
  let squares = 0n
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim() && !line.includes("\t")) continue
    if (points.length === 2000) return { error: "limit" } as const
    // Preserve missing spreadsheet cells, including a trailing tab.
    const cells = delimiter.test(line)
      ? line.split(delimiter, 3)
      : line.trim().split(/[ \u3000]+/, 3)
    const invalid = { error: "invalid", row: index + 1 } as const
    if (cells.length !== 2) return invalid
    const a = read(cells[0]!, lang)
    const b = read(cells[1]!, lang)
    if (a === null || b === null) return invalid
    const difference = reverse ? b - a : a - b
    const d = BigInt(difference)
    sum += d
    squares += d * d
    points.push({
      line: index + 1,
      a: a / scale,
      b: b / scale,
      mean: (a + b) / (2 * scale),
      difference,
      outside: false,
    })
  }
  if (!points.length) return { error: "empty" } as const
  if (points.length < 2) return { error: "few" } as const
  const n = BigInt(points.length)
  const numerator = n * squares - sum * sum
  const bias = Number(sum) / (points.length * scale)
  const sd = Math.sqrt(Number(numerator) / Number(n * (n - 1n))) / scale
  let lower = bias - 1.96 * sd
  let upper = bias + 1.96 * sd
  // Compare (d - bias)² > (49/25)² s² in integer units. Points exactly
  // on a limit stay inside, even with large readings and a tiny spread.
  const threshold = 49n * 49n * n * numerator
  for (const point of points) {
    const distance = 25n * (n * BigInt(point.difference) - sum)
    const squared = distance * distance * (n - 1n)
    point.outside = squared > threshold
    point.difference /= scale
    // Preserve exact equality when the CSV is compared in a spreadsheet.
    if (squared === threshold) {
      if (distance > 0n) upper = point.difference
      else lower = point.difference
    }
  }
  return {
    points,
    bias,
    sd,
    lower,
    upper,
    outside: points.filter((p) => p.outside),
  }
}
export type Agreement = Extract<
  ReturnType<typeof analyze>,
  { points: Observation[] }
>
