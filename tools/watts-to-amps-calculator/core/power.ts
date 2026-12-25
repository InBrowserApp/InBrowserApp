import { parseDecimalText } from "@workspace/localized-number"

export type Settings = {
  supply: "dc" | "single" | "three"
  reference: "lines" | "neutral"
  unit: "W" | "kW"
  target: "power" | "current"
}
export type Values = Record<"power" | "current" | "voltage" | "factor", string>

function read(text: string, lang: string) {
  if (text.length > 16 || /e/i.test(text)) return NaN
  const options = { allowGrouping: false }
  const local = parseDecimalText(text, lang, options)
  if (local.kind === "valid") return Number(local.value)
  const dot = parseDecimalText(text, "en", options)
  // Check grouping after the parser strips invisible direction marks.
  if (dot.kind !== "valid" || /^\+?[1-9]\d{0,2}\.\d{3}$/.test(dot.value))
    return NaN
  return Number(dot.value)
}

export function calculate(
  values: Values,
  { supply, reference, unit, target }: Settings,
  lang: string
) {
  const ac = supply !== "dc"
  const given = target === "power" ? "current" : "power"
  const fields: (keyof Values)[] = [given, "voltage"]
  if (ac) fields.push("factor")
  const errors: Partial<Record<keyof Values, "invalid" | "range">> = {}
  const numbers = { power: 0, current: 0, voltage: 0, factor: 1 }
  let missing = false
  for (const field of fields) {
    const text = values[field].trim()
    if (!text) {
      missing = true
      continue
    }
    const n = read(text, lang)
    if (!(n > 0)) errors[field] = "invalid"
    else if (field === "factor" && n > 1) errors.factor = "range"
    else numbers[field] = n
  }
  const [phase, multiplier] =
    supply !== "three"
      ? ["", 1]
      : reference === "lines"
        ? ["√3", Math.sqrt(3)]
        : ["3", 3]
  const terms = [phase, "V", target === "power" && "I", ac && "PF"]
    .filter(Boolean)
    .join(" × ")
  const formula =
    target === "power"
      ? "P = " + terms
      : ac
        ? "I = P / (" + terms + ")"
        : "I = P / V"
  if (Object.keys(errors).length) return { fields, errors, formula }
  if (missing) return { fields, errors, formula, incomplete: true }

  const volts = numbers.voltage * multiplier
  const apparent =
    target === "power"
      ? volts * numbers.current
      : (numbers.power * (unit === "kW" ? 1000 : 1)) / numbers.factor
  function format(value: number, suffix: string) {
    return (
      value.toLocaleString(lang, {
        maximumSignificantDigits: 8,
        useGrouping: false,
        notation: value < 1e-5 || value >= 1e10 ? "scientific" : "standard",
      }) +
      " " +
      suffix
    )
  }
  return {
    fields,
    errors,
    formula,
    result:
      target === "power"
        ? format(apparent * numbers.factor, "W")
        : format(apparent / volts, "A"),
    apparent: ac ? format(apparent, "VA") : undefined,
  }
}
