import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv, serializeCsvRow } from "@workspace/record-csv/table"

export type Method = "pearson" | "spearman"
type Cell = { n: number; r: number | null }
type Column = (number | null)[]

function ranks(values: number[]) {
  const order = values.map((_, i) => i).sort((a, b) => values[a]! - values[b]!)
  const result: number[] = []
  for (let i = 0; i < order.length;) {
    let end = i + 1
    while (end < order.length && values[order[i]!] === values[order[end]!])
      end++
    const rank = (i + 1 + end) / 2
    while (i < end) result[order[i++]!] = rank
  }
  return result
}

// Shift before averaging to preserve small changes around a large offset.
// Scaling each vector keeps squares away from overflow and underflow.
function prepare(input: number[], method: Method) {
  const values = method === "spearman" ? ranks(input) : input
  const origin = values[0]!
  const scale = Math.max(...values.map((x) => Math.abs(x - origin)))
  if (!scale) return null
  // Decimal subtraction avoids cancellation when measurements vary by
  // less than 0.1% of their baseline. The scale cancels from the ratio.
  const scaled =
    Math.abs(origin) > scale * 1000 && !values.every(Number.isSafeInteger)
      ? values.map((x) => new Decimal(x).minus(origin).toNumber() / scale)
      : values.map((x) => (x - origin) / scale)
  const mean = scaled.reduce((a, b) => a + b) / scaled.length
  return scaled.map((x) => x - mean)
}

function paired(a: Column, b: Column, method: Method): Cell {
  const x: number[] = [],
    y: number[] = []
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== null && b[i] !== null) {
      x.push(a[i]!)
      y.push(b[i]!)
    }
  }
  const n = x.length
  if (n < 2) return { n, r: null }
  return correlation(prepare(x, method), prepare(y, method), n)
}

function correlation(u: number[] | null, v: number[] | null, n: number): Cell {
  if (!u || !v) return { n, r: null }
  let xx = 0,
    yy = 0,
    xy = 0
  for (let i = 0; i < n; i++) {
    xx += u[i]! * u[i]!
    yy += v[i]! * v[i]!
    xy += u[i]! * v[i]!
  }
  return { n, r: Math.max(-1, Math.min(1, xy / Math.sqrt(xx * yy))) }
}

function numeric(text: string, lang: string) {
  if (/^[+-]?\d{1,15}$/.test(text)) return Number(text)
  if (text.length > 512) return
  const parsed = parseDecimalText(text.replaceAll("−", "-"), lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid") return
  const digits = parsed.value
    .split(/[eE]/)[0]!
    .replace(/[-+.]/g, "")
    .replace(/^0+|0+$/g, "")
  const value = Number(parsed.value)
  if (
    digits.length > 15 ||
    Math.abs(value) > 1e150 ||
    (digits && Math.abs(value) < 1e-150)
  )
    return
  return value
}

export function analyze(
  text: string,
  header: boolean,
  method: Method,
  lang: string
) {
  if (text.length > 200000) return { error: "limit" } as const
  if (!text.trim()) return { error: "empty" } as const
  let doc: ReturnType<typeof parseCsv>
  try {
    // Decimal commas can outnumber real delimiters in headerless spreadsheets.
    const separator = header ? undefined : text.match(/[\t;]/)?.[0]
    doc = parseCsv(text, "", "utf-8", separator)
  } catch {
    return { error: "shape" } as const
  }
  const rows = Array.from(doc.rows.entries()).filter(([, row]) =>
    row.some((cell) => cell.trim())
  )
  const first = rows[0]?.[1] ?? []
  const count = rows.length - Number(header)
  if (count > 2000) return { error: "limit" } as const
  if (
    count < 2 ||
    first.length < 2 ||
    first.length > 16 ||
    rows.some(([, row]) => row.length !== first.length)
  )
    return { error: "shape" } as const
  const names = first.map((s, i) =>
    header ? s.trim() : String.fromCharCode(65 + i)
  )
  if (
    names.some(
      (name) =>
        !name ||
        Array.from(name).length > 40 ||
        /[\p{Cc}\p{Zl}\p{Zp}]/u.test(name)
    ) ||
    new Set(names).size !== names.length
  )
    return { error: "names" } as const
  const columns: Column[] = names.map(() => [])
  for (let i = Number(header); i < rows.length; i++) {
    const [index, cells] = rows[i]!
    for (const [j, cell] of cells.entries()) {
      const value = cell.trim() ? numeric(cell, lang) : null
      if (value === undefined)
        return {
          error: "invalid",
          row: index + 1 + Number(!!doc.format.directive),
          column: j + 1,
        } as const
      columns[j]!.push(value)
    }
  }
  // Complete columns share the same observations. Otherwise filter before ranking.
  const ready = columns.map((column) =>
    column.every((x) => x !== null) ? prepare(column, method) : undefined
  )
  const matrix: Cell[][] = []
  for (const [i, a] of columns.entries()) {
    matrix.push(
      columns.map((b, j) => {
        if (j < i) return matrix[j]![i]!
        const u = ready[i],
          v = ready[j]
        return u === undefined || v === undefined
          ? paired(a, b, method)
          : correlation(u, v, count)
      })
    )
  }
  return { names, matrix }
}

export function exportMatrix(names: string[], matrix: Cell[][], lang: string) {
  // Never interpret pasted column labels as spreadsheet formulas.
  const labels = names.map((name) =>
    name.replace(
      /(^|[;,|])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－'])/gu,
      "$1'"
    )
  )
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 8 })
  function table(delimiter: string) {
    const rows = [
      ["", ...labels],
      ...matrix.map((row, i) => [
        labels[i]!,
        ...row.map(({ r }) => {
          if (r === null) return ""
          const value = Number(r.toFixed(8))
          return delimiter === "," ? String(value) : format.format(value || 0)
        }),
      ]),
    ]
    return rows.map((row) => serializeCsvRow(row, delimiter)).join("\r\n")
  }
  return { csv: table(","), copy: table("\t") }
}
