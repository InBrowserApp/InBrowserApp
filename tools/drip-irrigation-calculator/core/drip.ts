import { parseDecimalText } from "@workspace/localized-number"

export type Target = "minutes" | "water"
export type Inputs = Record<Target | "rate" | "emitters" | "plants", string>

export function calculate(input: Inputs, target: Target, lang: string) {
  const invalid: Partial<Record<keyof Inputs, boolean>> = {}
  function read(key: keyof Inputs) {
    const text = input[key].trim().normalize("NFKC")
    const parsed = parseDecimalText(text, lang)
    const value = parsed.kind === "valid" ? Number(parsed.value) : 0
    const count = key === "plants" || key === "emitters"
    if (
      value > 0 &&
      value <= 1e6 &&
      text.length <= 16 &&
      !/e/i.test(text) &&
      (!count || Number.isInteger(value))
    )
      return value
    invalid[key] = true
    return 0
  }
  const rate = read("rate")
  const emitters = read("emitters")
  const plants = read("plants")
  const amount = read(target === "minutes" ? "water" : "minutes")
  if (!rate || !emitters || !plants || !amount) return { invalid }
  const perPlant = rate * emitters
  const minutes = target === "minutes" ? (amount * 60) / perPlant : amount
  const water = target === "water" ? (perPlant * amount) / 60 : amount
  return {
    invalid,
    result: {
      minutes,
      water,
      total: water * plants,
      flow: perPlant * plants,
      perPlant,
      count: plants * emitters,
    },
  }
}
