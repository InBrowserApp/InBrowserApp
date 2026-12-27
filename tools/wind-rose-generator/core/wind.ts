import { parseDecimalText } from "@workspace/localized-number"
import { writeCsv } from "@workspace/record-csv"

export const example =
  "350;2\n0;4\n10;6\n360;2\n45;3\n55;2\n90;1\n100;4\n135;2\n180;4\n200;7\n225;5\n250;2\n260;3\n270;4\n280;7\n285;6\n315;2\n;0\n;0"
export const defaults = ["1", "3", "6"]

const compass = "N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW".split(" ")

// Thousandths keep exact half-sector boundaries and speed cutoffs inclusive.
function reading(raw: string, lang: string, max: number) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^\+?(?:\d{1,4}(?:\.\d{0,3})?|\.\d{1,3})$/.test(parsed.value)
  )
    return
  const value = Number(parsed.value)
  return value <= max ? Math.round(value * 1000) : undefined
}

function sector(direction: number, bins: number) {
  const span = 360000 / bins
  return Math.floor((direction + span / 2) / span) % bins
}

export function summarize(
  text: string,
  lang: string,
  sectors: number,
  limits: string[]
) {
  const calmBelow = reading(limits[0]!, lang, 9999)
  const middle = reading(limits[1]!, lang, 9999)
  const high = reading(limits[2]!, lang, 9999)
  if (
    calmBelow === undefined ||
    middle === undefined ||
    high === undefined ||
    calmBelow >= middle ||
    middle >= high
  )
    return { kind: "order" } as const
  const limit = { kind: "limit" } as const
  if (text.length > 300000) return limit
  const rows = Array.from({ length: sectors }, (_, i) => ({
    name: compass[i * (16 / sectors)]!,
    degrees: (i * 360) / sectors,
    bands: [0, 0, 0],
    count: 0,
  }))
  let count = 0,
    calm = 0
  const totals = [0, 0, 0]
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (++count > 10000) return limit
    const cells = row.split(/[\t;；]/)
    const invalid = { kind: "invalid", line: i + 1 } as const
    if (cells.length !== 2) return invalid
    const speed = reading(cells[1]!, lang, 9999)
    if (speed === undefined) return invalid
    const isCalm = speed === 0 || speed < calmBelow
    const direction = reading(cells[0]!, lang, 360)
    if (direction === undefined && (!isCalm || cells[0]!.trim())) return invalid
    if (isCalm) {
      calm++
      continue
    }
    const band = speed < middle ? 0 : speed < high ? 1 : 2
    const group = rows[sector(direction!, sectors)]!
    group.bands[band]!++
    group.count++
    totals[band]!++
  }
  if (!count) return { kind: "empty" } as const
  const max = Math.max(...rows.map((row) => row.count))
  // Five concentric rings with a whole percentage point step.
  const step = max ? Math.ceil((max * 20) / count) : 20
  const format = new Intl.NumberFormat(lang, { useGrouping: false })
  const [a, b, c] = [calmBelow, middle, high].map((v) =>
    format.format(v / 1000)
  )
  const ranges = [
    calmBelow === 0 ? "0 < v < " + b : a + " ≤ v < " + b,
    b + " ≤ v < " + c,
    "v ≥ " + c,
  ]
  const calmRange = calmBelow === 0 ? "v = 0" : "v < " + a
  return {
    kind: "valid",
    count,
    calm,
    step,
    rows,
    totals,
    ranges,
    calmRange,
  } as const
}
export type Rose = Extract<ReturnType<typeof summarize>, { kind: "valid" }>

export function frequency(lang: string) {
  const format = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  return (n: number, total: number) =>
    format.format(Math.round((n * 10000) / total) / 10000)
}

export function csv(
  rose: Rose,
  unit: string,
  m: { from: string; calm: string; total: string; share: string }
) {
  const { count, calm, rows, ranges, calmRange, totals } = rose
  const data = writeCsv(
    [
      m.from,
      "°",
      ...ranges.map((label) => label + " (" + unit + ")"),
      m.total,
      m.share + " (%)",
    ],
    [
      ...rows.map((row) => [
        row.name,
        row.degrees,
        ...row.bands,
        row.count,
        (100 * row.count) / count,
      ]),
      [
        m.calm + " (" + calmRange + " " + unit + ")",
        "",
        "",
        "",
        "",
        calm,
        (100 * calm) / count,
      ],
      [m.total, "", ...totals, count, 100],
    ]
  )
  return new Blob(["\uFEFF", data], { type: "text/csv;charset=utf-8" })
}
