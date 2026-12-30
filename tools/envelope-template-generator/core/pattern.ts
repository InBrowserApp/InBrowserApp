import { parseDecimalText } from "@workspace/localized-number"
export const presets = {
  C6: [162, 114],
  "US A2": [5.75 * 25.4, 4.375 * 25.4],
  "US A7": [7.25 * 25.4, 5.25 * 25.4],
} as const
export const pages = { A4: [210, 297], "US Letter": [215.9, 279.4] } as const
export const units = { mm: 1, in: 25.4 }
export type Unit = keyof typeof units
export type Paper = keyof typeof pages
export type Size = keyof typeof presets
export const fields = ["width", "height"] as const
export type Values = Record<(typeof fields)[number], string>
export function format(
  n: number,
  unit: Unit,
  lang: string,
  maximumFractionDigits = 10
) {
  return (n / units[unit]).toLocaleString(lang, {
    useGrouping: false,
    maximumFractionDigits,
  })
}
function read(text: string, unit: Unit, lang: string) {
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
export function convert(values: Values, from: Unit, to: Unit, lang: string) {
  const next = { ...values }
  for (const k of fields) {
    const n = read(values[k], from, lang)
    if (Number.isFinite(n)) next[k] = format(n, to, lang)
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
