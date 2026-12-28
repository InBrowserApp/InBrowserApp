import { parseDecimalText } from "@workspace/localized-number"

export const media = { air: 1, water: 1.333, glass: 1.5, diamond: 2.417 }
type Inputs = Record<"n1" | "n2" | "angle", string>
const rad = Math.PI / 180

export function refract(n1: number, n2: number, angle: number) {
  const critical = n1 > n2 ? Math.asin(n2 / n1) / rad : undefined
  let refraction: number | undefined
  if (critical !== undefined && Math.abs(angle - critical) < 1e-12)
    refraction = 90
  else if (critical === undefined || angle < critical)
    refraction =
      n1 === n2
        ? angle
        : Math.asin(Math.min(1, (n1 / n2) * Math.sin(angle * rad))) / rad
  return { angle, refraction, critical }
}

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, boolean>> = {}
  function read(key: keyof Inputs) {
    const raw = input[key]
    if (raw.length <= 128) {
      const parsed = parseDecimalText(
        raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "empty") return
      if (parsed.kind === "valid") {
        const n = Number(parsed.value) + 0 // Normalize negative zero.
        if (key === "angle" ? n >= 0 && n < 90 : n >= 1 && n <= 10) return n
      }
    }
    errors[key] = true
    return
  }
  const n1 = read("n1"),
    n2 = read("n2"),
    angle = read("angle")
  const result =
    n1 && n2 && angle !== undefined ? refract(n1, n2, angle) : undefined
  return { n1, n2, result, errors }
}
