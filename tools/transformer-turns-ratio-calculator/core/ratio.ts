import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 80 })
export const fields = {
  voltage: ["vp", "vs", "np"],
  turns: ["np", "ns", "vp"],
} as const
export type Mode = keyof typeof fields
export type Key = (typeof fields)[Mode][number]
export type Readings = Record<Key, string>

export function calculate(values: Readings, mode: Mode, lang: string) {
  const invalid: Partial<Record<Key, boolean>> = {}
  function read(key: Key) {
    const text = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const raw = lang === "ar" ? text.replace(".", "٫") : text
    const parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(raw, lang === "th" ? "th-u-nu-thai" : lang, {
            allowGrouping: false,
          })
        : null
    if (parsed?.kind === "valid") {
      const value = new D(parsed.value)
      if (value.gt(0) && (key.startsWith("v") || value.isInteger()))
        return value
    }
    invalid[key] = true
    return undefined
  }
  const [primary, secondary, extra] = fields[mode]
  const a = read(primary),
    b = read(secondary),
    input = read(extra)
  if (!a || !b) return { invalid }
  const direction = a.eq(b) ? "equal" : a.gt(b) ? "down" : "up"
  const factor = D.max(a, b).div(D.min(a, b))
  const output = input?.mul(b).div(a)
  const whole =
    mode === "voltage" && output && !output.isInteger()
      ? D.max(1, output.round())
      : undefined
  const rounded = whole && input ? a.mul(whole).div(input) : undefined
  return {
    invalid,
    result: { direction, factor, output, whole, rounded },
  } as const
}
