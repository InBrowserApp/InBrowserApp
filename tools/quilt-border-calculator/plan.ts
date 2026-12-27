import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "in" | "cm"
export const fields = ["width", "height", "fabric", "seam"] as const
type Field = (typeof fields)[number]
export type Input = Record<Field, string> & {
  borders: string[]
  first: "sides" | "ends"
}
export function example(unit: Unit, lang: string): Input {
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const [width, height, fabric, seam] =
    unit === "in"
      ? ([40.5, 52.5, 42, 0.25] as const)
      : ([103, 133, 106, 0.6] as const)
  return {
    width: fmt(width),
    height: fmt(height),
    fabric: fmt(fabric),
    seam: fmt(seam),
    first: "sides",
    borders: (unit === "in" ? [2, 4] : [5, 10]).map((n) => fmt(n)),
  }
}

// Ten-thousandths keep sixteenths of an inch and exact strip fits integral.
export const scale = 10000
function length(text: string, unit: Unit, lang: string) {
  const raw = text.trim()
  if (!raw) return "missing"
  if (raw.length > 24) return "invalid"
  const value = raw.replace(/[０-９．，／－]/g, (c) => c.normalize("NFKC"))
  const parse = (s: string) =>
    parseDecimalText(s, lang, { allowGrouping: false })
  if (unit === "in" && /[/⁄⅛¼⅜½⅝¾⅞]/.test(value)) {
    const normalized = value
      .replace(/[⅛¼⅜½⅝¾⅞]$/, (c) => " " + c.normalize("NFKC"))
      .trimStart()
      .replace(/\p{Nd}+/gu, (digits) => {
        const p = parse(digits)
        return p.kind === "valid" ? p.value : digits
      })
    const parts = /^(?:(\d{1,4})(?:\s+|-))?(\d{1,2})\s*[/⁄]\s*(2|4|8|16)$/.exec(
      normalized
    )
    if (!parts) return "invalid"
    const top = Number(parts[2]),
      bottom = Number(parts[3])
    if (!top || top >= bottom) return "invalid"
    return Number(parts[1] ?? 0) * scale + (top * scale) / bottom
  }
  const parsed = parse(value)
  if (parsed.kind !== "valid" || !/^\d{1,4}(\.\d{0,4})?$/.test(parsed.value))
    return "invalid"
  const n = Math.round(Number(parsed.value) * scale)
  return n > 0 ? n : "invalid"
}

function layer(
  width: number,
  height: number,
  border: number,
  seam: number,
  fabric: number,
  first: Input["first"],
  unit: Unit
) {
  const cut = border + 2 * seam
  const nextWidth = width + 2 * border
  const nextHeight = height + 2 * border
  const gain = fabric - 2 * seam
  // Each piece contributes its length less two seam allowances, one at each end.
  function pair(name: Input["first"], joined: number) {
    const span = joined - 2 * seam
    const remainder = span % gain
    return {
      name,
      joined,
      full: Math.floor(span / gain),
      short: remainder ? remainder + 2 * seam : 0,
    }
  }
  const pairs =
    first === "sides"
      ? [pair("sides", height), pair("ends", nextWidth)]
      : [pair("ends", width), pair("sides", nextHeight)]

  // Pack the four possible short pieces, longest first, within this fabric.
  const subcuts: number[][] = []
  const shorts = pairs
    .flatMap((p) => (p.short ? [p.short, p.short] : []))
    .sort((a, b) => b - a)
  for (const piece of shorts) {
    const strip = subcuts.find(
      (row) => row.reduce((sum, x) => sum + x, 0) + piece <= fabric
    )
    if (strip) strip.push(piece)
    else subcuts.push([piece])
  }
  const strips = subcuts.length + pairs.reduce((n, p) => n + 2 * p.full, 0)
  const required = strips * cut
  // One eighth of a yard is 11.43 cm. Round each purchase unit independently.
  const hundredthsCm = required * (unit === "in" ? 254 : 100)
  return {
    width: nextWidth,
    height: nextHeight,
    finishedWidth: nextWidth - 2 * seam,
    finishedHeight: nextHeight - 2 * seam,
    border,
    pairs,
    cut,
    strips,
    subcuts,
    required,
    eighths: Math.ceil(hundredthsCm / (1143 * scale)),
    tenths: Math.ceil(hundredthsCm / (1000 * scale)),
  }
}

export function calculate(input: Input, unit: Unit, lang: string) {
  const errors: Record<string, "missing" | "invalid"> = {}
  function read(key: string, text: string) {
    const value = length(text, unit, lang)
    if (typeof value === "number") return value
    errors[key] = value
    return 0
  }
  const width = read("width", input.width)
  const height = read("height", input.height)
  const seam = read("seam", input.seam)
  const fabric = read("fabric", input.fabric)
  const borders = input.borders.map((v, i) => read(String(i), v))
  if (Object.keys(errors).length) return { errors }
  if (Math.min(width, height, fabric) <= 2 * seam)
    return { errors, issue: "narrow" } as const
  const layers = []
  let top = { width, height }
  for (const border of borders) {
    const plan = layer(
      top.width,
      top.height,
      border,
      seam,
      fabric,
      input.first,
      unit
    )
    if (plan.strips > 1000) return { errors, issue: "limit" } as const
    layers.push(plan)
    top = plan
  }
  return {
    errors,
    result: { layers, seam, fabric, outer: layers.at(-1)!, first: input.first },
  }
}
export type Plan = NonNullable<ReturnType<typeof calculate>["result"]>
