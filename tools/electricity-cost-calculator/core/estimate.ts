import { Decimal } from "decimal.js"

export const EnergyDecimal = Decimal.clone({ precision: 1000 })
export type PowerUnit = "W" | "kW"

export function applianceEnergy(
  power: Decimal,
  unit: PowerUnit,
  hours: Decimal,
  days: Decimal
) {
  const kilowatts = unit === "W" ? power.div(1000) : power
  const daily = kilowatts.times(hours)
  return { daily, total: daily.times(days) }
}

export function estimateCost(energy: Decimal, rate: Decimal, fixed: Decimal) {
  const energyCharge = energy
    .times(rate)
    .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
  const fixedCharge = fixed.toDecimalPlaces(2, Decimal.ROUND_HALF_UP)

  return { energyCharge, fixedCharge, total: energyCharge.plus(fixedCharge) }
}
