import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 64 })
// Work in km/h so that equivalent velocities cancel without a repeating decimal.
export const factors = { "m/s": 3.6, "km/h": 1, mph: 1.609344 }
export const directions = {
  source: ["toward", "away"],
  observer: ["approach", "recede"],
} as const
export type Actor = keyof typeof directions
export type Field = "frequency" | "sound" | Actor
export type Values = Record<Field, string>
export type Motion = Record<
  Actor,
  { unit: keyof typeof factors; away: boolean }
>
type Issue = "positive" | "motion" | "sonic"

export function calculate(input: Values, motion: Motion, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return null
    const moving = key === "source" || key === "observer"
    const parsed =
      raw.length <= 20 && !/e/i.test(raw)
        ? parseDecimalText(
            raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) || (moving && n.isZero())) return n
    }
    errors[key] = moving ? "motion" : "positive"
    return null
  }
  const f = read("frequency")
  const c = read("sound")?.times(factors["m/s"])
  function velocity(actor: Actor) {
    const { unit, away } = motion[actor]
    const speed = read(actor)?.times(factors[unit])
    if (!speed) return null
    if (c && speed.gte(c)) {
      errors[actor] = "sonic"
      return null
    }
    return away ? speed.neg() : speed
  }
  const source = velocity("source")
  const observer = velocity("observer")
  if (!f || !c || !source || !observer) return { errors, result: null }
  const denominator = c.minus(source)
  const observed = f.times(c.plus(observer)).div(denominator)
  // Compute the shift directly so a small change survives even for a large carrier frequency.
  const change = source.plus(observer).div(denominator)
  const shift = f.times(change)
  return { errors, result: { observed, shift, change } }
}

export function format(
  value: Decimal,
  lang: string,
  key: "observed" | "shift" | "change"
) {
  const rounded = value.toSignificantDigits(8)
  const percent = key === "change"
  const exponent = rounded.e + (percent ? 2 : 0)
  return (rounded.isZero() ? 0 : rounded.toNumber()).toLocaleString(lang, {
    style: percent ? "percent" : "decimal",
    maximumSignificantDigits: 8,
    useGrouping: false,
    signDisplay: key === "observed" ? "auto" : "exceptZero",
    notation: exponent < -4 || exponent >= 10 ? "scientific" : "standard",
  })
}
