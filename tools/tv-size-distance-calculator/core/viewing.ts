import { parseDecimalText } from "@workspace/localized-number"

export const units = { m: 1, ft: 0.3048 }
export type Unit = keyof typeof units
export type Input = { distance: string; diagonal: string; unit: Unit }

export function example(lang: string): Input {
  return { distance: (2.5).toLocaleString(lang), diagonal: "65", unit: "m" }
}

function read(text: string, lang: string) {
  const raw = text
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  if (raw.length > 32 || /[eE]/.test(raw)) return
  const parsed = parseDecimalText(
    raw,
    /^[0-9]*\.[0-9]+$/.test(raw) ? "en" : lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid") return
  const value = Number(parsed.value)
  return value > 0 ? value : undefined
}

const widthPerInch = (0.0254 * 16) / Math.hypot(16, 9)
// Width divided by eye-to-screen distance at each horizontal angle.
const ratio30 = 2 * Math.tan(Math.PI / 12)
const ratio40 = 2 * Math.tan(Math.PI / 9)

export function calculate(input: Input, lang: string) {
  const distance = read(input.distance, lang)
  const diagonal = read(input.diagonal, lang)
  const meters = distance && distance * units[input.unit]
  const width = diagonal && diagonal * widthPerInch
  return {
    distanceError: !!input.distance.trim() && !distance,
    diagonalError: !!input.diagonal.trim() && !diagonal,
    meters,
    diagonal,
    size: meters
      ? [(meters * ratio30) / widthPerInch, (meters * ratio40) / widthPerInch]
      : undefined,
    seating: width ? [width / ratio40, width / ratio30] : undefined,
    panel: width ? [width, (width * 9) / 16] : undefined,
    angle:
      width && meters
        ? (2 * Math.atan2(width, 2 * meters) * 180) / Math.PI
        : undefined,
  }
}
