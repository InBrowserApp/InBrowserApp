export const presets = {
  ease: ["0.25", "0.1", "0.25", "1"],
  linear: ["0", "0", "1", "1"],
  "ease-in": ["0.42", "0", "1", "1"],
  "ease-out": ["0", "0", "0.58", "1"],
  "ease-in-out": ["0.42", "0", "0.58", "1"],
}

export function coordinate(raw: string, index: number) {
  const text = raw.trim().replace(",", ".").replace("−", "-")
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return NaN
  const n = Number(text)
  if (!Number.isFinite(Math.fround(n))) return NaN
  if (index % 2 === 0 && (n < 0 || n > 1)) return NaN
  return n
}
