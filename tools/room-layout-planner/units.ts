export type Unit = "cm" | "in"

const centimetersPerInch = 2.54

export function toCentimeters(value: number, unit: Unit) {
  return unit === "in" ? value * centimetersPerInch : value
}

export function displayNumber(value: number, unit: Unit) {
  return Number((value / toCentimeters(1, unit)).toFixed(3))
}

export function lengthFormatter(lang: string, unit: Unit) {
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    style: "unit",
    unit: unit === "cm" ? "centimeter" : "inch",
  })
  return (value: number) => number.format(value / toCentimeters(1, unit))
}
