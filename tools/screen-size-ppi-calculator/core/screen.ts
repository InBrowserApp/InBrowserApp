import Decimal from "decimal.js"

export const lengthUnits = ["inch", "centimeter"] as const
export type LengthUnit = (typeof lengthUnits)[number]

const centimetersPerInch = "2.54"
const millimetersPerInch = "25.4"

export function convertLength(
  value: Decimal,
  from: LengthUnit,
  to: LengthUnit
) {
  if (from === to) return value
  return from === "inch"
    ? value.times(centimetersPerInch)
    : value.div(centimetersPerInch)
}

function greatestCommonDivisor(a: number, b: number) {
  while (b !== 0) {
    const remainder = a % b
    a = b
    b = remainder
  }
  return a
}

export function calculateScreen(
  horizontal: number,
  vertical: number,
  diagonal: Decimal,
  unit: LengthUnit
) {
  const pixelDiagonal = new Decimal(horizontal)
    .pow(2)
    .plus(new Decimal(vertical).pow(2))
    .sqrt()
  const ppi = pixelDiagonal.div(convertLength(diagonal, unit, "inch"))
  const divisor = greatestCommonDivisor(horizontal, vertical)

  return {
    ppi,
    width: new Decimal(horizontal).div(ppi),
    height: new Decimal(vertical).div(ppi),
    aspectRatio: [horizontal / divisor, vertical / divisor] as const,
    pixelPitch: new Decimal(millimetersPerInch).div(ppi),
  }
}
