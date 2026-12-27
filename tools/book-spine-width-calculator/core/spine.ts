/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
// KDP paperback cover specifications, inches per interior page.
const factors = { white: "0.002252", cream: "0.0025", premium: "0.002347" }
export const papers = ["white", "cream", "premium", "caliper", "ppi"] as const
export type Paper = (typeof papers)[number]
export type Unit = "in" | "mm"
type Field = "pages" | "width" | "height" | "bleed" | "caliper" | "ppi"
export type Values = Record<Field, { text: string; unit: Unit }>
export function initial(lang: string, example: boolean): Values {
  const value = (n: number) => ({
    text: example ? n.toLocaleString(lang) : "",
    unit: "in" as const,
  })
  return {
    pages: value(200),
    width: value(6),
    height: value(9),
    bleed: value(0.125),
    caliper: value(100),
    ppi: value(400),
  }
}
export function format(mm: Decimal, unit: Unit, lang: string) {
  const n = unit === "mm" ? mm : mm.div(25.4)
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    ...(n.gt(0) && n.lt(0.0001)
      ? { maximumSignificantDigits: 4 }
      : { maximumFractionDigits: 6 }),
  }).format(n.toFixed() as `${number}`)
}

export function calculate(
  values: Values,
  paper: Paper,
  unit: Unit,
  lang: string
) {
  const errors: Partial<Record<Field, "even" | "positive" | "nonnegative">> = {}
  const display: Partial<Record<Field, string>> = {}
  function read(key: Field) {
    const { text, unit: source } = values[key]
    display[key] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed =
      raw.length <= 20 && !/e/i.test(raw)
        ? parseDecimalText(lang === "ar" ? raw.replace(".", "٫") : raw, lang, {
            allowGrouping: key === "pages",
          })
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (key === "pages") {
        if (n.gte(2) && n.lte(10000) && n.mod(2).isZero()) return n
      } else if (n.gt(0) || (key === "bleed" && n.isZero())) {
        if (key === "caliper" || key === "ppi") return n
        const mm = source === "mm" ? n.abs() : n.abs().times(25.4)
        if (source !== unit) display[key] = format(mm, unit, lang)
        return mm
      }
    }
    errors[key] =
      key === "pages" ? "even" : key === "bleed" ? "nonnegative" : "positive"
    return
  }
  const pages = read("pages"),
    width = read("width"),
    height = read("height"),
    bleed = read("bleed")
  const isCustom = paper === "ppi" || paper === "caliper"
  const custom = isCustom ? read(paper) : undefined
  if (!pages) return { display, errors }
  let spine: Decimal
  if (isCustom) {
    if (!custom) return { display, errors }
    spine =
      paper === "ppi"
        ? pages.times(25.4).div(custom)
        : pages.times(custom).div(2000)
  } else spine = pages.times(factors[paper]).times(25.4)
  if (spine.gt(5000)) return { errors, display, range: true }
  if (!width || !height || !bleed) return { display, errors, spine }
  const left = bleed.plus(width),
    right = left.plus(spine)
  const fullWidth = right.plus(left)
  const fullHeight = height.plus(bleed.times(2))
  if (fullWidth.gt(5000) || fullHeight.gt(5000))
    return { errors, display, spine, range: true }
  const result = { spine, left, right, fullWidth, fullHeight, bleed }
  return { errors, display, spine, result }
}

// Use the same physical dimensions for the preview and the downloaded overlay.
export function guide({
  spine,
  left,
  right,
  fullWidth,
  fullHeight,
  bleed,
}: NonNullable<ReturnType<typeof calculate>["result"]>) {
  const stroke = D.min(fullWidth, fullHeight).div(420)
  const trimWidth = fullWidth.minus(bleed.times(2))
  const trimHeight = fullHeight.minus(bleed.times(2))
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${fullWidth}mm" height="${fullHeight}mm" viewBox="0 0 ${fullWidth} ${fullHeight}" fill="none" stroke-width="${stroke}">
<path fill="#f97316" fill-opacity=".3" fill-rule="evenodd" d="M0 0H${fullWidth}V${fullHeight}H0Z M${bleed} ${bleed}h${trimWidth}v${trimHeight}H${bleed}Z"/>
<rect x="${left}" width="${spine}" height="${fullHeight}" fill="#7dd3fc" fill-opacity=".6"/>
<path d="M${left} 0V${fullHeight} M${right} 0V${fullHeight}" stroke="#0369a1"/>
<rect x="${bleed}" y="${bleed}" width="${trimWidth}" height="${trimHeight}" stroke="#c2410c" stroke-dasharray="${stroke.times(5)} ${stroke.times(3)}"/>
</svg>`
}
