import { parseColumns } from "@workspace/localized-number/columns"
import { Decimal } from "decimal.js"
import { pf } from "lib-r-math.js"

export const example = "1\t3\t5\n2\t4\t6\n3\t5\t7"

// Preserve the full range of 32-character decimals in sums and squared sums.
const D = Decimal.clone({ precision: 150 })
export function analyze(text: string, lang: string) {
  const data = parseColumns(text, lang)
  if (data.error) return data
  const { n } = data
  const groups = data.columns.map((column) => {
    let sum = new D(0),
      squares = new D(0)
    for (const value of column) {
      const x = new D(value)
      sum = sum.plus(x)
      squares = squares.plus(x.times(x))
    }
    return { count: column.length, sum, squares }
  })
  const k = groups.length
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
