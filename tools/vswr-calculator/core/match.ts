import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const sources = ["vswr", "loss", "s11", "gamma", "power"] as const
export type Source = (typeof sources)[number]
export type Reading = Source | "mismatch"

// At 400 dB return loss, the reflected power fraction is 1e-40.
// Keep enough precision to subtract it from one before taking the log.
const D = Decimal.clone({ precision: 56 })
const one = new D(1)

export function convert(source: Source, raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace("−", "-")
  if (!text) return
  if (text.length > 24 || /e/i.test(text)) return "invalid"
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return "invalid"
  const n = new D(parsed.value)
  let r: Decimal
  switch (source) {
    case "vswr":
      if (n.lt(1)) return "vswrError"
      r = n.minus(1).div(n.plus(1))
      break
    case "s11":
    case "loss": {
      const loss = source === "loss" ? n : n.neg()
      if (loss.lt(0) || loss.gt(400)) return "dbError"
      r = D.pow(10, loss.div(-20))
      break
    }
    case "gamma":
      if (n.lt(0) || n.gt(1)) return "invalid"
      r = n.abs()
      break
    case "power":
      if (n.lt(0) || n.gt(100)) return "invalid"
      r = n.abs().div(100).sqrt()
  }
  const reflected = r.times(r)
  const loss = r.log(10).times(-20)
  return {
    vswr: one.plus(r).div(one.minus(r)),
    loss,
    s11: loss.neg(),
    gamma: r,
    power: reflected.times(100),
    mismatch: one.minus(reflected).log(10).times(-10),
  }
}

export function format(value: Decimal, lang: string, key: Reading) {
  if (!value.isFinite()) return value.isNegative() ? "−∞" : "∞"
  const rounded = value.toSignificantDigits(6)
  const display = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
    notation: rounded.e < -5 || rounded.e >= 9 ? "scientific" : "standard",
  }).format(rounded.isZero() ? 0 : rounded.toNumber())
  // Keep near-perfect matches distinguishable from the exact limits.
  if (
    (((key === "vswr" || key === "gamma") && rounded.eq(1)) ||
      (key === "power" && rounded.eq(100))) &&
    !value.eq(rounded)
  )
    return (value.lt(rounded) ? "< " : "> ") + display
  return display
}
