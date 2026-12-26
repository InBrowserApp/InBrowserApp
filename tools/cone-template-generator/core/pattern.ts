import { parseDecimalText } from "@workspace/localized-number"

export const defaults = { bottom: "60", top: "30", height: "75", tab: "8" }
export type Values = typeof defaults
export type Unit = keyof typeof scales
export const scales = { mm: 1, cm: 10, in: 25.4 }
export type Field = keyof Values
export const fields = Object.keys(defaults) as Field[]
type Point = [number, number]
export type Pattern = {
  width: number
  height: number
  cut: string
  join: string
  slant: number
  angle: number
  wrap: number
}

function millimeters(text: string, unit: Unit, lang: string) {
  const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || /e/i.test(raw)) return NaN
  // Drop conversion noise below the exported path precision so equal ends
  // stay equal after a round trip through inches.
  return Number((Number(parsed.value) * scales[unit]).toPrecision(11))
}

export function convert(values: Values, from: Unit, to: Unit, lang: string) {
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 12,
  })
  const next = { ...values }
  for (const field of fields) {
    const n = millimeters(values[field], from, lang)
    if (Number.isFinite(n)) next[field] = format.format(n / scales[to])
  }
  return next
}

export function calculate(values: Values, unit: Unit, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "range" | "wide" | "overlap">
  > = {}
  function length(field: Field) {
    const n = millimeters(values[field], unit, lang)
    const optional = field === "top" || field === "tab"
    if (optional && !values[field].trim()) return 0
    if (!Number.isFinite(n) || (n < 1 && !(optional && n === 0)))
      errors[field] = optional ? "nonnegative" : "positive"
    else if (n > 5000) errors[field] = "range"
    return n
  }
  const bottom = length("bottom"),
    top = length("top"),
    height = length("height"),
    tab = length("tab")
  if (Object.keys(errors).length) return { errors }
  const outer = Math.max(bottom, top),
    inner = Math.min(bottom, top)
  const delta = (outer - inner) / 2
  const slant = Math.hypot(height, delta)
  const half = (Math.PI * delta) / slant
  const wrap = Math.PI * outer
  if (tab * 2 >= slant || tab >= wrap)
    return { errors: { tab: "wide" as const } }

  // Angle t runs from -1 to 1 across each arc. Express the radius times
  // sin(angle) and the sagitta locally to avoid subtracting huge radii
  // when the two diameters are almost equal.
  function point(d: number, t: number): Point {
    const a = t * half
    const s = (Math.PI * d * t) / 2
    const inset = d === outer ? 0 : slant
    return a === 0
      ? [s, inset]
      : [(s * Math.sin(a)) / a, inset + (s * 2 * Math.sin(a / 2) ** 2) / a]
  }
  const start = point(outer, -1)
  const end = point(outer, 1)
  const small: Point = half === 0 ? [end[0], slant] : point(inner, 1)
  const bevel: Point[] = []
  if (tab) {
    // The tab must fit both the open wedge when flat and the sector
    // when rolled. Taper it away from the tip, allowing 10% clearance.
    const gap = 2 * Math.min(half, Math.PI - half)
    let inset = tab
    if (gap > 0 && gap < Math.PI / 2)
      inset = Math.max(
        tab,
        tab / Math.tan(gap * 0.9) - (Math.PI * inner) / (2 * half)
      )
    if (inset + tab >= slant)
      return {
        errors: {
          tab: half < Math.PI / 2 ? ("wide" as const) : ("overlap" as const),
        },
      }
    for (const along of [tab, slant - inset]) {
      bevel.push([
        end[0] - along * Math.sin(half) + tab * Math.cos(half),
        end[1] + along * Math.cos(half) + tab * Math.sin(half),
      ])
    }
  }
  const extent = half > Math.PI / 2 ? wrap / (2 * half) : end[0]
  const xs = bevel.map((p) => p[0]),
    ys = bevel.map((p) => p[1])
  const left = Math.min(-extent, ...xs),
    upper = Math.min(0, ...ys)
  const width = Math.max(extent, ...xs) - left + 10
  const pageHeight = Math.max(slant, end[1], small[1], ...ys) - upper + 10
  if (Math.max(width, pageHeight) > 5080) return { errors, large: true }

  const xy = ([x, y]: Point) =>
    [x - left + 5, y - upper + 5].map((n) => Number(n.toFixed(6))).join(" ")
  // Cubic segments of at most 15 degrees give a smooth path in both SVG and PDF.
  function arc(d: number, sign: number) {
    const count = Math.ceil((half * 24) / Math.PI)
    const handle =
      ((2 * Math.PI * d * Math.tan(half / (2 * count))) / (3 * half)) * sign
    const control = (t: number, k: number): Point => {
      const [x, y] = point(d, t)
      return [x + k * Math.cos(t * half), y + k * Math.sin(t * half)]
    }
    let path = ""
    for (let i = 0; i < count; i++) {
      const a = sign * ((2 * i) / count - 1),
        b = sign * ((2 * (i + 1)) / count - 1)
      path +=
        " C " +
        xy(control(a, handle)) +
        " " +
        xy(control(b, -handle)) +
        " " +
        xy(point(d, b))
    }
    return path
  }
  let cut = "M " + xy(start) + (half === 0 ? " L " + xy(end) : arc(outer, 1))
  for (const p of [...bevel, small]) cut += " L " + xy(p)
  if (half === 0) cut += " L " + xy([start[0], slant])
  else if (inner > 0) cut += arc(inner, -1)
  const pattern: Pattern = {
    width,
    height: pageHeight,
    slant,
    angle: (half * 360) / Math.PI,
    wrap,
    cut: cut + " Z",
    join: tab ? "M " + xy(end) + " L " + xy(small) : "",
  }
  return { errors, pattern }
}
