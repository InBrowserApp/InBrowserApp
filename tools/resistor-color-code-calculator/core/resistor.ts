export const colors = {
  black: "#171717",
  brown: "#804020",
  red: "#dc2626",
  orange: "#fb8017",
  yellow: "#ffdc1a",
  green: "#159447",
  blue: "#215bc7",
  violet: "#8f42c2",
  gray: "#85858c",
  white: "#fff",
  gold: "#c69c32",
  silver: "#cbd0d6",
  pink: "#fc94bd",
}
const leading = {
  brown: 1,
  red: 2,
  orange: 3,
  yellow: 4,
  green: 5,
  blue: 6,
  violet: 7,
  gray: 8,
  white: 9,
}
// IEC 60062:2016. The first band cannot be a leading zero.
const digits = { black: 0, ...leading }
export const options = {
  first: leading,
  second: digits,
  third: digits,
  multiplier: {
    pink: 0.001,
    silver: 0.01,
    gold: 0.1,
    ...Object.fromEntries(
      Object.entries(digits).map(([color, n]) => [color, 10 ** n])
    ),
  },
  tolerance: {
    silver: 10,
    gold: 5,
    red: 2,
    brown: 1,
    green: 0.5,
    blue: 0.25,
    violet: 0.1,
    orange: 0.05,
    yellow: 0.02,
    gray: 0.01,
  },
  coefficient: {
    black: 250,
    brown: 100,
    red: 50,
    orange: 15,
    yellow: 25,
    green: 20,
    blue: 10,
    violet: 5,
    gray: 1,
  },
}
export type Band = keyof typeof options
export type Color = keyof typeof colors
export type Selection = Record<Band, Color>
export const initial: Selection = {
  first: "yellow",
  second: "violet",
  third: "black",
  multiplier: "red",
  tolerance: "gold",
  coefficient: "brown",
}

export function calculate(count: number, choice: Selection, lang: string) {
  const bands: Band[] = ["first", "second"]
  if (count >= 5) bands.push("third")
  bands.push("multiplier")
  if (count >= 4) bands.push("tolerance")
  if (count === 6) bands.push("coefficient")
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 8 })
  function meaning(band: Band, n: number) {
    const text = format.format(n)
    if (band === "multiplier") return "×" + text
    if (band === "tolerance") return "±" + text + "%"
    if (band === "coefficient") return "±" + text + " ppm/K"
    return text
  }
  function value(band: Band) {
    const values: Record<string, number> = options[band]
    return values[choice[band]]!
  }
  const pair = value("first") * 10 + value("second")
  const significant = count >= 5 ? pair * 10 + value("third") : pair
  const resistance = significant * value("multiplier")
  const tolerance = count === 3 ? 20 : value("tolerance")
  const scales = [
    [1e9, "GΩ"],
    [1e6, "MΩ"],
    [1e3, "kΩ"],
  ] as const
  const [scale, unit] = scales.find(
    ([threshold]) => resistance >= threshold
  ) ?? [1, "Ω"]
  const ohms = (percent: number) =>
    format.format((resistance * percent) / (100 * scale)) + " " + unit
  return {
    bands,
    meaning,
    nominal: ohms(100),
    tolerance: meaning("tolerance", tolerance),
    minimum: ohms(100 - tolerance),
    maximum: ohms(100 + tolerance),
    coefficient:
      count === 6 ? meaning("coefficient", value("coefficient")) : "",
    formula:
      format.format(significant) +
      " × " +
      format.format(value("multiplier")) +
      " Ω",
  }
}
