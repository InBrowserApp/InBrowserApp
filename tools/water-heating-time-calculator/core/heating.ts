import { parseDecimalText } from "@workspace/localized-number"

export const choices = {
  volume: ["L", "US gal"],
  temperature: ["°C", "°F"],
  power: ["W", "kW"],
} as const
export type Group = keyof typeof choices
export type Field = "volume" | "start" | "target" | "power" | "efficiency"
type Reading = { text: string; unit: string }
export const example: Record<Field, Reading> = {
  volume: { text: "1", unit: "L" },
  start: { text: "20", unit: "°C" },
  target: { text: "100", unit: "°C" },
  power: { text: "2000", unit: "W" },
  efficiency: { text: "90", unit: "%" },
}
const gallon = 3.785411784
function read({ text, unit }: Reading, lang: string) {
  const raw = text.trim().replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
  if (!raw) return undefined
  if (raw.length > 20 || /e/i.test(raw)) return NaN
  const parsed = parseDecimalText(
    unit === "%" ? raw.replace(/^[%٪]|[%٪]$/, "") : raw,
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid") return NaN
  const n = Number(parsed.value)
  switch (unit) {
    case "US gal":
      return n * gallon
    case "kW":
      return n * 1000
    case "°F":
      return (n - 32) / 1.8
    default:
      return n
  }
}

// Keep the original measurement so repeated unit changes cannot accumulate rounding.
export function display(input: Reading, unit: string, lang: string) {
  if (input.unit === unit) return input.text
  const value = read(input, lang)
  if (value === undefined || Number.isNaN(value)) return input.text
  const n =
    unit === "US gal"
      ? value / gallon
      : unit === "kW"
        ? value / 1000
        : unit === "°F"
          ? value * 1.8 + 32
          : value
  return n.toLocaleString(lang, {
    maximumSignificantDigits: 9,
    useGrouping: false,
  })
}
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "percent" | "temperatureError" | "order">
  > = {}
  function get(key: Field) {
    const n = read(input[key], lang)
    if (n === undefined) return
    if (key === "start" || key === "target") {
      if (!(n >= 0 && n <= 100)) errors[key] = "temperatureError"
    } else if (key === "efficiency") {
      if (!(n > 0 && n <= 100)) errors[key] = "percent"
    } else if (!(n > 0)) errors[key] = "positive"
    return n
  }
  const liters = get("volume"),
    start = get("start"),
    target = get("target"),
    watts = get("power"),
    percent = get("efficiency")
  if (
    start !== undefined &&
    target !== undefined &&
    !errors.start &&
    !errors.target &&
    target <= start
  )
    errors.target = "order"
  if (
    !liters ||
    start === undefined ||
    target === undefined ||
    !watts ||
    !percent ||
    Object.keys(errors).length
  )
    return { errors }
  const heat = 4.184 * liters * (target - start)
  const joules = (heat * 1000) / (percent / 100)
  return {
    errors,
    result: { heat, electricity: joules / 3600000, seconds: joules / watts },
  }
}
