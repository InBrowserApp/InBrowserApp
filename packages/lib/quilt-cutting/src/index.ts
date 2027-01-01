import { parseDecimalText } from "@workspace/localized-number"

const fractions = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"]

export function inches(eighths: number, format: (n: number) => string) {
  const whole = Math.floor(eighths / 8)
  return (whole ? format(whole) : "") + fractions[eighths % 8] + "″"
}

function integer(text: string, lang: string) {
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  return parsed.kind === "valid" && /^\d{1,4}$/.test(parsed.value)
    ? Number(parsed.value)
    : NaN
}

// Preserve the boundary in 3⅜ before expanding the fraction glyph to 3/8.
function readSide(text: string, lang: string) {
  const raw = text
    .replace(/["″”]$/, "")
    .replace(/[⅛¼⅜½⅝¾⅞]/g, (c) => " " + c.normalize("NFKC"))
    .replace(/⁄/g, "/")
    .trim()
  if (raw.includes("/")) {
    const match =
      /^(?:(\p{Nd}+)(?:\s+|-\s*))?(\p{Nd}+)\s*\/\s*(\p{Nd}+)$/u.exec(raw)
    if (!match) return NaN
    const whole = integer(match[1] ?? "0", lang)
    const top = integer(match[2]!, lang)
    const bottom = integer(match[3]!, lang)
    if (match[1] && top >= bottom) return NaN
    return whole * 8 + (top * 8) / bottom
  }
  const decimal = parseDecimalText(raw, lang, { allowGrouping: false })
  return decimal.kind === "valid" &&
    /^\d{0,2}(?:\.\d{0,3})?$/.test(decimal.value)
    ? Number(decimal.value) * 8
    : NaN
}

export function readCuttingInput(
  input: { finished: string; needed: string },
  lang: string
) {
  const clean = (s: string) =>
    s
      .replace(/[\u061c\u200e\u200f\u2066-\u2069]/g, "")
      .trim()
      .replace(/[０-９．，／]/g, (c) => c.normalize("NFKC"))
  const finished = readSide(clean(input.finished), lang)
  const needed = integer(clean(input.needed), lang)
  const errors: Partial<
    Record<"finished" | "needed", "missing" | "badSize" | "badCount">
  > = {}
  if (!Number.isInteger(finished) || finished < 4 || finished > 480)
    errors.finished = input.finished.trim() ? "badSize" : "missing"
  if (!needed) errors.needed = input.needed.trim() ? "badCount" : "missing"
  return { errors, finished, needed }
}
