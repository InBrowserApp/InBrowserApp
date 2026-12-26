import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { pt, qt } from "lib-r-math.js"

export const example =
  "68\t72\n74\t76\n81\t80\n65\t70\n77\t80\n72\t73\n88\t90\n79\t79"

// Keep sums and squared differences exact across the allowed range of
// 32-character decimal inputs, even with large offsets or tiny changes.
const D = Decimal.clone({ precision: 150 })
const delimiter = /[\t;；؛]/

function read(cell: string, lang: string) {
  const raw = cell
    .replace("−", "-")
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  if (/[eE]/.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new D(parsed.value) : null
}

export function analyze(text: string, lang: string) {
  if (text.length > 256000) return { error: "limit" } as const
  let pairs = 0
  let sum = new D(0)
  let squares = new D(0)
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    // Do not collapse an empty spreadsheet cell into its neighbor.
    if (!line.trim() && !line.includes("\t")) continue
    const cells = (
      delimiter.test(line)
        ? line.split(delimiter, 3)
        : line.trim().split(/[ 　]+/, 3)
    ).map((cell) => cell.trim())
    if (pairs === 5000 || cells.some((cell) => cell.length > 32))
      return { error: "limit" } as const
    const invalid = { error: "invalid", row: index + 1 } as const
    if (cells.length !== 2) return invalid
    const before = read(cells[0]!, lang)
    const after = read(cells[1]!, lang)
    if (!before || !after) return invalid
    const delta = after.minus(before)
    sum = sum.plus(delta)
    squares = squares.plus(delta.times(delta))
    pairs++
  }
  if (!pairs) return { error: "empty" } as const
  if (pairs < 2) return { error: "few" } as const
  const df = pairs - 1
  const numerator = squares.times(pairs).minus(sum.times(sum))
  if (numerator.isZero()) return { error: "constant" } as const
  const mean = sum.div(pairs).toNumber()
  const sd = Math.sqrt(numerator.div(pairs * df).toNumber())
  const se = sd / Math.sqrt(pairs)
  const t = mean / se
  const margin = -qt(0.025, df) * se
  const digits = Math.max(6, Math.ceil(Math.log10(Math.abs(mean) / margin)) + 4)
  if (digits > 15) return { error: "precision" } as const
  const p = 2 * pt(-Math.abs(t), df)
  return {
    pairs,
    df,
    mean,
    sd,
    t,
    p,
    low: mean - margin,
    high: mean + margin,
    digits,
  }
}

export function formatResult(
  result: Extract<ReturnType<typeof analyze>, { p: number }>,
  lang: string
) {
  const { mean, t, df, p, sd, pairs, low, high, digits } = result
  const format = (n: number, maximumSignificantDigits = 6) =>
    (n || 0).toLocaleString(lang, {
      maximumSignificantDigits,
      notation:
        Math.abs(n) >= 1e12 || (n !== 0 && Math.abs(n) < 1e-5)
          ? "scientific"
          : "standard",
    })
  const threshold = [0.1, 0.05, 0.01, 0.001].includes(Number(p.toPrecision(6)))
  return {
    p: p < 1e-12 ? "< " + format(1e-12) : format(p, threshold ? 17 : 6),
    mean: format(mean, digits),
    interval: "[" + format(low, digits) + "; " + format(high, digits) + "]",
    pairs: format(pairs),
    sd: format(sd),
    t: format(t),
    df: format(df),
  }
}
