import { parseDecimalText } from "@workspace/localized-number"

export function read(text: string, lang: string) {
  const normalized = text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(normalized, lang, { allowGrouping: false })
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" ? Number(parsed.value) : NaN
}

export function calculate(chord: number, height: number) {
  if (!(chord > 0 && height > 0)) return null
  const half = chord / 2
  const radius = ((half / height) * half + height) / 2
  const theta = 4 * Math.atan2(height, half)
  const length = radius * theta
  const angle = (theta * 180) / Math.PI
  // For shallow arcs the usual theta - sin(theta) loses significant digits.
  const square = theta * theta
  const area =
    theta < 0.1
      ? ((length ** 2 * theta) / 12) *
        (1 - (square / 20) * (1 - (square / 42) * (1 - square / 72)))
      : (radius ** 2 * (theta - Math.sin(theta))) / 2
  const diameter = 2 * radius
  if (
    ![diameter, length, angle, area].every((n) => Number.isFinite(n) && n > 0)
  )
    return null
  return { chord, height, radius, diameter, length, angle, area }
}
