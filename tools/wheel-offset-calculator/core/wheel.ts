import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const sides = ["current", "replacement"] as const
export const fields = ["width", "offset"] as const
export type Wheel = Record<(typeof fields)[number], string>
const D = Decimal.clone({ precision: 32 })

export function measure(wheel: Wheel, lang: string) {
  const errors = new Set<keyof Wheel>()
  function read(key: keyof Wheel) {
    const text = wheel[key]
      .trim()
      .replace(/[０-９ＥＴＪｅｔｊ．，＋－]/g, (c) => c.normalize("NFKC"))
      .replace("−", "-")
    if (!text) return
    const number =
      key === "offset"
        ? text.replace(/^ET\s*/i, "")
        : text.replace(/J{1,2}$/i, "").trim()
    // Rim markings commonly use a decimal point even in comma locales.
    const locale =
      key === "width" && /^\d+\.\d{1,2}$/.test(number)
        ? "en"
        : lang === "th"
          ? "th-u-nu-thai"
          : lang
    const parsed = parseDecimalText(number, locale, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      parsed.value.length <= 12 &&
      !/[eE]/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (key === "offset" || n.gt(0)) return n
    }
    errors.add(key)
    return undefined
  }
  const half = read("width")?.times("12.7")
  const et = read("offset")
  // Coordinates in mm relative to the mounting face. Positive points outboard.
  const span =
    half && et ? { left: half.neg().minus(et), right: half.minus(et) } : null
  return { errors, span }
}
