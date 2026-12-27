import { readCell } from "@workspace/localized-number/cells"

export type Unit = "in" | "cm"
export const fields = [
  "columns",
  "rows",
  "width",
  "height",
  "gap",
  "seam",
  "fabric",
] as const
type Field = (typeof fields)[number]
export type Input = Record<Field, string> & { frame: boolean; stones: boolean }
export function example(unit: Unit, lang: string): Input {
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const inch = unit === "in"
  return {
    columns: fmt(4),
    rows: fmt(5),
    width: fmt(inch ? 12 : 30),
    height: fmt(inch ? 12 : 30),
    gap: fmt(inch ? 2 : 5),
    seam: fmt(inch ? 0.25 : 0.6),
    fabric: fmt(inch ? 42 : 106),
    frame: false,
    stones: true,
  }
}

// Integer ten-thousandths also represent sixteenths of an inch exactly.
export const scale = 10000
function length(text: string, unit: Unit, lang: string) {
  if (text.length > 24) return 0
  if (unit === "in" && /[/／⁄⅛¼⅜½⅝¾⅞]/.test(text)) {
    const value = text
      .replace(/[／－]/g, (c) => c.normalize("NFKC"))
      .replace(/[⅛¼⅜½⅝¾⅞]$/, (c) => " " + c.normalize("NFKC"))
      .trimStart()
      .replace(/\p{Nd}+/gu, (d) => readCell(d, lang) ?? d)
    const parts = /^(?:(\d{1,4})(?:\s+|-))?(\d{1,2})\s*[/⁄]\s*(2|4|8|16)$/.exec(
      value
    )
    if (!parts) return 0
    const top = Number(parts[2]),
      bottom = Number(parts[3])
    if (!top || top >= bottom) return 0
    return Number(parts[1] ?? 0) * scale + (top * scale) / bottom
  }
  const value = readCell(text, lang)
  return value && /^\d{1,4}(\.\d{0,4})?$/.test(value)
    ? Math.round(Number(value) * scale)
    : 0
}

type Piece = {
  name: "vertical" | "horizontal" | "squares"
  quantity: number
  size: number
  full: number
  short: number
}
type Pattern = { times: number; cuts: { quantity: number; size: number }[] }

// Fill strips with the longer subcuts first. Combine identical cutting
// instructions so even large grids have a short, repeatable cutting list.
function material(
  name: "sashing" | "squares",
  pieces: Piece[],
  cut: number,
  fabric: number,
  unit: Unit
) {
  const lengths = new Map<number, number>()
  let strips = 0
  for (const piece of pieces) {
    strips += piece.full * piece.quantity
    if (piece.short)
      lengths.set(piece.short, (lengths.get(piece.short) ?? 0) + piece.quantity)
  }
  if (strips > 5000) return null
  const patterns: Pattern[] = []
  const sizes = [...lengths.keys()].sort((a, b) => b - a)
  while (lengths.size) {
    const cuts = []
    let left = fabric,
      times = Infinity
    for (const size of sizes) {
      const remaining = lengths.get(size) ?? 0
      const quantity = Math.min(remaining, Math.floor(left / size))
      if (!quantity) continue
      cuts.push({ size, quantity })
      left -= size * quantity
      times = Math.min(times, Math.floor(remaining / quantity))
    }
    for (const { size, quantity } of cuts) {
      const rest = lengths.get(size)! - times * quantity
      if (rest) lengths.set(size, rest)
      else lengths.delete(size)
    }
    patterns.push({ times, cuts })
    strips += times
  }
  const required = strips * cut
  const hundredthsCm = required * (unit === "in" ? 254 : 100)
  return {
    name,
    pieces,
    patterns,
    strips,
    required,
    eighths: Math.ceil(hundredthsCm / (1143 * scale)),
    tenths: Math.ceil(hundredthsCm / (1000 * scale)),
  }
}

export function calculate(input: Input, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, "missing" | "invalid" | "countError">> =
    {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) {
      errors[key] = "missing"
      return 0
    }
    if (key === "columns" || key === "rows") {
      const n = readCell(raw, lang)
      if (n && /^\d{1,2}$/.test(n) && Number(n) >= 1 && Number(n) <= 30)
        return Number(n)
      errors[key] = "countError"
      return 0
    }
    const n = length(raw, unit, lang)
    if (!n) errors[key] = "invalid"
    return n
  }
  const columns = read("columns"),
    rows = read("rows"),
    width = read("width"),
    height = read("height"),
    gap = read("gap"),
    seam = read("seam"),
    fabric = read("fabric")
  if (Object.keys(errors).length) return { errors }
  const { stones, frame } = input
  const across = columns + (frame ? 1 : -1),
    down = rows + (frame ? 1 : -1)
  if (!across && !down) return { errors, issue: "single" } as const
  const gain = fabric - 2 * seam
  if (gain <= 0) return { errors, issue: "narrow" } as const
  const cut = gap + 2 * seam
  const squares = stones ? across * down : 0
  if (squares && cut > fabric) return { errors, issue: "small" } as const
  const finishedWidth = columns * width + across * gap
  const finishedHeight = rows * height + down * gap
  // Each joined segment contributes its cut length minus two seam allowances.
  function piece(name: Piece["name"], quantity: number, span: number): Piece {
    const remainder = span % gain
    return {
      name,
      quantity,
      size: span + 2 * seam,
      full: Math.floor(span / gain),
      short: remainder ? remainder + 2 * seam : 0,
    }
  }
  const pieces = []
  if (across) pieces.push(piece("vertical", rows * across, height))
  if (down)
    pieces.push(
      piece(
        "horizontal",
        stones ? columns * down : down,
        stones ? width : finishedWidth
      )
    )
  const sashing = material("sashing", pieces, cut, fabric, unit)
  const corners = squares
    ? material("squares", [piece("squares", squares, gap)], cut, fabric, unit)
    : null
  if (!sashing || sashing.strips + (corners?.strips ?? 0) > 5000)
    return { errors, issue: "limit" } as const
  return {
    errors,
    result: {
      width,
      height,
      columns,
      rows,
      frame,
      stones,
      across,
      down,
      gap,
      seam,
      cut,
      fabric,
      finishedWidth,
      finishedHeight,
      materials: corners ? [sashing, corners] : [sashing],
    },
  }
}
export type Plan = NonNullable<ReturnType<typeof calculate>["result"]>
