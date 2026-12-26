import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const tolerances = { J: [5, 5], K: [10, 10], M: [20, 20], Z: [20, 80] } as const
type Letter = keyof typeof tolerances
const units = ["pF", "nF", "µF"] as const

export function readCapacitor(text: string, lang: string) {
  const input = text
    .trim()
    .replace(/[０-９Ａ-Ｚａ-ｚ．，]/g, (c) => c.normalize("NFKC"))
  if (!input) return
  const mark = /^(\p{Nd}{3})\s*([jJkKmMzZ]?)$/u.exec(input)
  const value = /^(.+)([pnuµμ])f$/i.exec(input)
  const raw = mark?.[1] ?? value?.[1]
  if (!raw) return "invalid"
  const parsed = parseDecimalText(raw, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid") return "invalid"
  const number = new Decimal(parsed.value)
  if (number.lte(0)) return "invalid"
  let pf: Decimal
  let code: string
  const letter = mark?.[2]?.toUpperCase() as Letter | "" | undefined
  const prefix = value?.[2]?.toLowerCase()
  if (prefix) {
    if (number.sd() > 2) return "inexact"
    pf = number.times(prefix === "p" ? 1 : prefix === "n" ? 1000 : 1e6)
    if (pf.lt("0.1") || pf.gt(990e6)) return "inexact"
    const exponent = pf.e - 1
    code =
      pf.div(Decimal.pow(10, exponent)).toFixed() +
      (exponent < 0 ? 10 + exponent : exponent)
  } else {
    if (number.lt(100)) return "invalid"
    code = parsed.value
    const last = Number(code[2])
    // The two fractional multipliers wrap around after 7.
    const exponent = last >= 8 ? last - 10 : last
    pf = new Decimal(code.slice(0, 2) + "e" + exponent)
  }
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  })
  const show = (n: Decimal) => format.format(n.toNumber())
  const values = units.map((unit, i) => show(pf.div(1000 ** i)) + " " + unit)
  const best = pf.gte(1e6) ? 2 : pf.gte(1000) ? 1 : 0
  const result = { code: code + (letter ?? ""), values, best }
  if (!letter) return { ...result, details: undefined }
  const [minus, plus] = tolerances[letter]
  const percent = new Intl.NumberFormat(lang, { style: "percent" }).format
  const tolerance =
    minus === plus
      ? "±" + percent(minus / 100)
      : "−" + percent(minus / 100) + " / +" + percent(plus / 100)
  const nominal = pf.div(1000 ** best)
  const bound = (percent: number) => show(nominal.times(percent).div(100))
  const range =
    bound(100 - minus) + " – " + bound(100 + plus) + " " + units[best]
  return { ...result, details: { tolerance, range } }
}
