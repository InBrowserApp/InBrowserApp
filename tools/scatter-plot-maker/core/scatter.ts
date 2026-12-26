import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

const scale = 10000

function axis(values: number[], zero: boolean) {
  let low = Math.min(...values)
  let high = Math.max(...values)
  if (zero) {
    low = Math.min(low, 0)
    high = Math.max(high, 0)
  }
  if (low === high) {
    const padding = Math.max(scale, Math.ceil(Math.abs(low) * 0.05))
    low -= padding
    high += padding
  }
  // Work in ten-thousandths so close readings at a high baseline stay distinct.
  const rough = (high - low) / 5
  const power = 10 ** Math.max(0, Math.floor(Math.log10(rough)))
  const step = [1, 2, 5, 10].find((n) => n * power >= rough)! * power
  const start = Math.floor(low / step) * step
  const end = Math.ceil(high / step) * step
  return {
    start,
    end,
    ticks: Array.from(
      { length: (end - start) / step + 1 },
      (_, i) => start + i * step
    ),
  }
}

function label(s: string) {
  return s
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

export function analyze(
  text: string,
  lang: string,
  names: boolean,
  zero: boolean
) {
  if (text.length > 50000) return { kind: "limit" } as const
  if (!text.trim()) return { kind: "empty" } as const
  function number(cell: string) {
    const parsed = parseDecimalText(cell.replaceAll("−", "-"), lang, {
      allowGrouping: false,
    })
    if (
      parsed.kind === "valid" &&
      /^[-+]?\d{1,9}(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      return Math.round(Number(parsed.value) * scale) || 0
    }
    return undefined
  }
  const rows: { cells: string[]; line: number }[] = []
  try {
    // A headerless decimal pair like 1,5;2,5 can score as three CSV columns.
    const firstLine = /^[\r\n]*([^\r\n]+)/.exec(text)![1]!
    const separator = ["\t", ";"].find((delimiter) => {
      const pair = firstLine.split(delimiter, 2)
      return (
        pair.length === 2 && pair.every((cell) => number(cell) !== undefined)
      )
    })
    const csv = parseCsv(text, "", "utf-8", separator)
    const start = csv.format.directive ? 2 : 1
    for (const [i, cells] of csv.rows.entries()) {
      if (!csv.blankRows?.has(i)) rows.push({ cells, line: start + i })
    }
  } catch {
    return { kind: "format" } as const
  }
  if (!rows.length) return { kind: "format" } as const
  const first = rows[0]!.cells.map(label)
  const width = first.length
  if (width !== 2 && width !== 3) return { kind: "format" } as const
  // A numeric pair in another decimal convention is still data, not a header.
  if (names) {
    if (
      first.includes("") ||
      first
        .slice(0, 2)
        .every(
          (s) =>
            /^[-+−]?[.,]?\p{Nd}[\p{Nd}.,]*$/u.test(s) ||
            parseDecimalText(s, lang, { allowGrouping: false }).kind === "valid"
        )
    )
      return { kind: "header" } as const
    if (first.some((s) => Array.from(s).length > 24))
      return { kind: "limit" } as const
    rows.shift()
  }
  if (rows.length < 2 || rows.length > 500) return { kind: "limit" } as const
  const groups: string[] = []
  const points: { x: number; y: number; group: number }[] = []
  for (const { cells: row, line } of rows) {
    const invalid = { kind: "invalid", row: line } as const
    if (row.length !== width) return invalid
    const x = number(row[0]!),
      y = number(row[1]!)
    const name = label(row[2] ?? "")
    if (x === undefined || y === undefined || (width === 3 && !name))
      return invalid
    if (Array.from(name).length > 24) return { kind: "limit" } as const
    if (name && !groups.includes(name)) groups.push(name)
    if (groups.length > 4) return { kind: "groups" } as const
    points.push({ x, y, group: name ? groups.indexOf(name) : 0 })
  }
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  })
  const value = (n: number) => format.format(n / scale)
  function dimension(key: "x" | "y", name: string) {
    const { start, end, ticks } = axis(
      points.map((p) => p[key]),
      zero
    )
    const ratio = (n: number) => (n - start) / (end - start)
    return {
      name,
      ratio,
      ticks: ticks.map((n) => ({
        text: value(n),
        ratio: ratio(n),
        zero: n === 0,
      })),
    }
  }
  const x = dimension("x", names ? first[0]! : "X")
  const y = dimension("y", names ? first[1]! : "Y")
  return {
    kind: "valid",
    x,
    y,
    groups,
    points: points.map((p) => ({
      x: x.ratio(p.x),
      y: y.ratio(p.y),
      group: p.group,
      text: [
        groups[p.group],
        x.name + " = " + value(p.x),
        y.name + " = " + value(p.y),
      ]
        .filter(Boolean)
        .join(" · "),
    })),
  } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
