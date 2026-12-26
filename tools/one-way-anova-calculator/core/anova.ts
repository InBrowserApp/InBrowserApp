import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { pf } from "lib-r-math.js"

export const example = "1\t3\t5\n2\t4\t6\n3\t5\t7"

// Preserve the full range of 32-character decimals in sums and squared sums.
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
  const groups: { count: number; sum: Decimal; squares: Decimal }[] = []
  let n = 0
  for (const [row, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    // Tabs retain interior gaps in columns copied from a spreadsheet.
    const cells = delimiter.test(line)
      ? line.split(delimiter, 21)
      : line.trim().split(/[ 　]+/, 21)
    if (cells.length > 20) return { error: "limit" } as const
    for (const [column, cell] of cells.entries()) {
      const group = (groups[column] ??= {
        count: 0,
        sum: new D(0),
        squares: new D(0),
      })
      const raw = cell.trim()
      if (!raw) continue
      if (raw.length > 32 || ++n > 10000) return { error: "limit" } as const
      const x = read(raw, lang)
      if (!x)
        return { error: "invalid", row: row + 1, column: column + 1 } as const
      group.count++
      group.sum = group.sum.plus(x)
      group.squares = group.squares.plus(x.times(x))
    }
  }
  if (!n) return { error: "empty" } as const
  const k = groups.length
  if (k < 2 || groups.some((g) => g.count < 2)) return { error: "few" } as const
  const total = groups.reduce((acc, g) => acc.plus(g.sum), new D(0))
  let within = 0,
    between = 0
  // A shared precision keeps equal means identical even for unequal group sizes.
  const meanPlaces = Math.max(...groups.map((group) => group.sum.dp())) + 10
  const summary = groups.map(({ count, sum, squares }) => {
    // Subtract before dividing so large offsets cannot hide small differences.
    const ss = squares.times(count).minus(sum.times(sum)).div(count).toNumber()
    within += ss
    const delta = sum
      .times(n)
      .minus(total.times(count))
      .div(n * count)
      .toNumber()
    between += count * delta * delta
    return {
      count,
      mean: sum.div(count).toDecimalPlaces(meanPlaces).toFixed(),
      sd: Math.sqrt(ss / (count - 1)),
    }
  })
  if (!within) return { error: "constant" } as const
  const df1 = k - 1,
    df2 = n - k
  const msBetween = between / df1,
    msWithin = within / df2
  const f = msBetween / msWithin
  const p = pf(f, df1, df2, undefined, false)
  return {
    summary,
    between,
    within,
    df1,
    df2,
    msBetween,
    msWithin,
    f,
    p,
    eta: between / (between + within),
  }
}
