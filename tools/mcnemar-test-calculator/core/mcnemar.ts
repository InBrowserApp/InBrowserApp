export function mcnemar(b: number, c: number) {
  const n = b + c
  if (!n) return null
  // Under symmetry every direction sequence has the same probability.
  // Sum binomial coefficients through the smaller count, then double the tail.
  const sum = 1n << BigInt(n)
  if (b === c) return { two: sum, sum }
  let weight = 1n
  let tail = 1n
  for (let i = 1; i <= Math.min(b, c); i++) {
    weight = (weight * BigInt(n - i + 1)) / BigInt(i)
    tail += weight
  }
  return { two: 2n * tail, sum }
}
