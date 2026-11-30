export const millimetersPerUnit = {
  millimeter: 1,
  centimeter: 10,
  meter: 1000,
  inch: 25.4,
}

export type SourceUnit = keyof typeof millimetersPerUnit

export function dimensionsInMillimeters(
  { x, y, z }: { x: number; y: number; z: number },
  zUp: boolean,
  unit: SourceUnit
) {
  const scale = millimetersPerUnit[unit]
  return [x * scale, (zUp ? z : y) * scale, (zUp ? y : z) * scale] as const
}
