import { parseDecimalText } from "@workspace/localized-number"

// Store readings in ten-thousandths to keep subtraction and rounding exact.
function gravity(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(",", ".")
  if (!text) return
  if (!/^(?:\p{Nd}{3,4}|\p{Nd}?[.٫]\p{Nd}{1,4}|\p{Nd})$/u.test(text)) return NaN
  const parsed = parseDecimalText(
    text,
    lang === "th"
      ? "th-u-nu-thai"
      : lang === "ar" || lang === "hi"
        ? lang
        : "en",
    {
      allowGrouping: false,
    }
  )
  if (parsed.kind !== "valid") return NaN
  const n = Number(parsed.value)
  return Math.round(n * (!/[.٫]/.test(text) && text.length >= 3 ? 10 : 10000))
}
export function calculate(original: string, final: string, lang: string) {
  const og = gravity(original, lang)
  const fg = gravity(final, lang)
  const originalError = og !== undefined && !(og > 10000 && og <= 13000)
  const finalError = fg !== undefined && !(fg >= 9000 && fg <= 13000)
  const order =
    og !== undefined &&
    fg !== undefined &&
    !originalError &&
    !finalError &&
    fg > og
  if (!og || !fg || originalError || finalError || order)
    return { originalError, finalError, order }
  const drop = og - fg
  return {
    originalError,
    finalError,
    order,
    result: {
      og: og / 10000,
      fg: fg / 10000,
      abv: Math.round((drop * 13125) / 10000) / 100,
      attenuation: Math.round((drop * 1000) / (og - 10000)) / 10,
    },
  }
}
