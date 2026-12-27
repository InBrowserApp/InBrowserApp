import { parseNumber } from "@workspace/localized-number"

// Store readings in ten-thousandths to keep subtraction and rounding exact.
export function gravity(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[.,]/, lang === "ar" ? "٫" : ".")
  if (!text) return
  if (!/^(?:\p{Nd}{3,4}|\p{Nd}?[.٫]\p{Nd}{1,4}|\p{Nd})$/u.test(text)) return NaN
  const parsed = parseNumber(
    text,
    lang === "th"
      ? "th-u-nu-thai"
      : lang === "ar" || lang === "hi"
        ? lang
        : "en"
  )
  if (parsed.kind !== "valid") return NaN
  const thousandths = !/[.٫]/.test(text) && text.length >= 3
  return Math.round(parsed.value * (thousandths ? 10 : 10000))
}
