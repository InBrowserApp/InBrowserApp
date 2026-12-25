export const types = [4, 6, 8, 10, 12, 20, 100] as const
export type Sides = (typeof types)[number]

function face(sides: Sides) {
  // Reject the incomplete last group so every face has the same number of byte values.
  const limit = 256 - (256 % sides)
  const byte = new Uint8Array(1)
  do {
    crypto.getRandomValues(byte)
  } while (byte[0]! >= limit)
  return (byte[0]! % sides) + 1
}
export function formatModifier(value: number) {
  if (!value) return ""
  return value > 0 ? " + " + value : " − " + Math.abs(value)
}

export function roll(count: number, sides: Sides, modifier: number) {
  const values = Array.from({ length: count }, () => face(sides))
  const total = values.reduce((sum, value) => sum + value, modifier)
  const adjustment = formatModifier(modifier)
  const notation = count + "d" + sides + adjustment
  const detail = values.join(" + ") + adjustment
  return {
    values,
    sides,
    total,
    notation,
    detail,
    text:
      notation +
      ": " +
      (count === 1 && modifier === 0 ? total : detail + " = " + total),
  }
}
