import { parseDecimalText } from "@workspace/localized-number"
export const presets = {
  C6: { width: 162, height: 114 },
  "US A2": { width: 146.05, height: 111.125 },
  "US A7": { width: 184.15, height: 133.35 },
} as const
export const scaleBar = "M0 0 H50 M0 -1.5 V1.5 M50 -1.5 V1.5"
export const pages = { A4: [210, 297], "US Letter": [215.9, 279.4] } as const
const units = { mm: 1, in: 25.4 }
export type Unit = keyof typeof units
export type Paper = keyof typeof pages
export type Size = keyof typeof presets
export const fields = ["width", "height"] as const
// Keep edited text until a unit change. Numeric values are always millimeters.
export type Values = Record<(typeof fields)[number], string | number>
export function format(n: number | string, unit: Unit, lang: string) {
  if (typeof n === "string") return n
  return (n / units[unit]).toLocaleString(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  })
}
function read(text: string | number, unit: Unit, lang: string) {
  if (typeof text === "number") return text
  if (text.length > 64) return NaN
  const parsed = parseDecimalText(
    text
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid"
    ? Number((Number(parsed.value) * units[unit]).toPrecision(9))
    : NaN
}
export function millimeters(values: Values, from: Unit, lang: string) {
  const next = { ...values }
  for (const k of fields) {
    const n = read(values[k], from, lang)
    if (Number.isFinite(n)) next[k] = n
  }
  return next
}
export function calculate(
  values: Values,
  unit: Unit,
  paper: Paper,
  lang: string
) {
  const width = read(values.width, unit, lang)
  const height = read(values.height, unit, lang)
  const errors = { width: !(width >= 40), height: !(height >= 40) }
  if (errors.width || errors.height) return { errors }

  // The back stops 6 mm below the opening. Two 10 mm tabs fold under it.
  const top = Math.min(height / 3, 42)
  const bottom = top + height
  const end = bottom + height - 6
  const right = 10 + width
  const outer = right + 10
  const inset = Math.min(width / 5, top * 0.65)
  const [short, long] = pages[paper]
  // Allow 7 mm on each side, with 5 mm extra below for the scale.
  const requiredWidth = outer + 14
  const requiredHeight = end + 19
  const portrait = requiredWidth <= short && requiredHeight <= long
  const landscape = requiredWidth <= long && requiredHeight <= short
  const oversized = !portrait && !landscape
  const pageWidth = portrait ? short : landscape ? long : requiredWidth
  const pageHeight = portrait ? long : landscape ? short : requiredHeight
  if (Math.max(pageWidth, pageHeight) > 5080) return { errors, large: true }

  const cut = `M10 ${top} L${10 + inset} 0 H${right - inset} L${right} ${top}
 L${outer} ${top + 4} V${bottom - 4} L${right} ${bottom}
 L${right - 1} ${end} H11 L10 ${bottom} L0 ${bottom - 4} V${top + 4} Z`
  const fold = `M10 ${top} H${right} V${bottom} H10 Z`
  const strip = (x: number) =>
    `M${x} ${bottom + 6} h5.5 v${height - 14} h-5.5 Z`
  const glue = strip(12.5) + " " + strip(right - 8)
  return {
    errors,
    pattern: {
      cut,
      fold,
      glue,
      oversized,
      pageWidth,
      pageHeight,
      x: (pageWidth - outer) / 2,
      y: (pageHeight - end - 5) / 2,
    },
  }
}
export type Pattern = NonNullable<ReturnType<typeof calculate>["pattern"]>
