import { parseNumber } from "@workspace/localized-number"

export type Triple<T> = [T, T, T]
export type Unit = "m" | "ft"

const metersPerFoot = 0.3048

export function measurement(value: string, language: string) {
  const result = parseNumber(value, language)
  return result.kind === "valid" ? result.value : NaN
}

export function convertDistance(value: number, to: Unit) {
  return to === "m" ? value * metersPerFoot : value / metersPerFoot
}

export function dimensionsInMeters(
  values: Triple<string>,
  unit: Unit,
  language: string
) {
  const scale = unit === "ft" ? metersPerFoot : 1
  const dimensions = values.map(
    (value) => measurement(value, language) * scale
  ) as Triple<number>
  if (!dimensions.every((dimension) => dimension > 0)) return undefined
  return dimensions
}

export function absorptionCoefficients(
  values: Triple<string>,
  language: string
) {
  const coefficients = values.map((value) =>
    measurement(value, language)
  ) as Triple<number>
  return coefficients.every(
    (coefficient) => coefficient >= 0 && coefficient <= 1
  )
    ? coefficients
    : undefined
}

export function estimateReverberation(
  [length, width, height]: Triple<number>,
  [floor, ceiling, walls]: Triple<number>
) {
  const floorArea = length * width
  const wallArea = 2 * (length + width) * height
  const surfaceArea = 2 * floorArea + wallArea
  const volume = floorArea * height
  const equivalentArea = floorArea * (floor + ceiling) + wallArea * walls
  const meanAbsorption = equivalentArea / surfaceArea
  const roomFactor = 0.161 * volume
  return {
    volume,
    equivalentArea,
    sabine: roomFactor / equivalentArea,
    eyring: roomFactor / (-surfaceArea * Math.log1p(-meanAbsorption)),
  }
}

export function decayTicks(sabine: number) {
  const duration = Number.isFinite(sabine) ? Math.max(sabine, 0.1) : 1
  const target = duration / 4
  const scale = 10 ** Math.floor(Math.log10(target))
  const step =
    [1, 2, 2.5, 5, 10].find((factor) => factor * scale >= target)! * scale
  const end = Math.min(step * 4, Number.MAX_VALUE)
  return [0, end / 4, end / 2, end * 0.75, end] as const
}
