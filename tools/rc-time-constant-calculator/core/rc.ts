import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["r", "c", "full", "elapsed", "target"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const units: Partial<Record<Field, Record<string, number>>> = {
  r: { Ω: 1, kΩ: 1e3, MΩ: 1e6 },
  c: { pF: 1e-12, nF: 1e-9, µF: 1e-6, mF: 1e-3, F: 1 },
  elapsed: { ns: 1e-9, µs: 1e-6, ms: 1e-3, s: 1, min: 60 },
}
export const defaults: Partial<Values> = { r: "kΩ", c: "µF", elapsed: "s" }
export type Mode = "charge" | "discharge"
export function fraction(mode: Mode, t: number) {
  return mode === "charge" ? -Math.expm1(-t) : Math.exp(-t)
}

export function calculate(
  values: Values,
  scales: Partial<Values>,
  mode: Mode,
  lang: string
) {
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "between" | "range">
  > = {}
  function read(key: Field) {
    const text = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    const input = parsed.kind === "valid" ? Number(parsed.value) : null
    if (input === null || input < 0 || (input === 0 && key !== "elapsed")) {
      errors[key] = key === "elapsed" ? "nonnegative" : "positive"
      return null
    }
    const value = input * (units[key]?.[scales[key]!] ?? 1)
    // Bound exponents so products and ratios stay in the normal floating-point range.
    if (value > 1e40 || (input !== 0 && value < 1e-40)) {
      errors[key] = "range"
      return null
    }
    return value
  }
  const r = read("r"),
    c = read("c"),
    full = read("full"),
    elapsed = read("elapsed"),
    target = read("target")
  const tau = r && c ? r * c : null
  if (full && target && target >= full) errors.target = "between"
  const time = tau && elapsed !== null ? elapsed / tau : null
  const voltage = full && time !== null ? full * fraction(mode, time) : null
  let crossing = null
  if (tau && full && target && target < full) {
    // Retain small changes near either endpoint.
    const ratio = target / full
    const delay =
      mode === "charge"
        ? ratio < 0.5
          ? -Math.log1p(-ratio)
          : -Math.log((full - target) / full)
        : ratio < 0.5
          ? -Math.log(ratio)
          : -Math.log1p((target - full) / full)
    crossing = tau * delay
  }
  return { errors, tau, full, elapsed, target, time, voltage, crossing }
}
