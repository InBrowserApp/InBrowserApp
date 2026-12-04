export function parseNumber(text: string) {
  if (!/^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return undefined
  const value = Number(text)
  return Number.isFinite(value) ? value : undefined
}

export function parseNumbers(text: string) {
  const values = text.split(",").map((part) => parseNumber(part.trim()))
  return values.every((value) => value !== undefined) ? values : undefined
}
