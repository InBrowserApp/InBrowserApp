import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
export const fields = ["V", "I", "R", "P"] as const
export type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
export const units: Record<Field, Record<string, number>> = {
  V: { mV: 0.001, V: 1, kV: 1000 },
  I: { µA: 0.000001, mA: 0.001, A: 1 },
  R: { mΩ: 0.001, Ω: 1, kΩ: 1000, MΩ: 1e6 },
  P: { µW: 0.000001, mW: 0.001, W: 1, kW: 1000 },
}

function solve({ V, I, R, P }: Partial<Record<Field, Decimal>>) {
  if (V && I) return { R: [V.div(I), "V / I"], P: [V.mul(I), "V × I"] } as const
  if (V && R)
    return { I: [V.div(R), "V / R"], P: [V.pow(2).div(R), "V² / R"] } as const
  if (V && P)
    return { I: [P.div(V), "P / V"], R: [V.pow(2).div(P), "V² / P"] } as const
  if (I && R)
    return { V: [I.mul(R), "I × R"], P: [I.pow(2).mul(R), "I² × R"] } as const
  if (I && P)
    return { V: [P.div(I), "P / I"], R: [P.div(I.pow(2)), "P / I²"] } as const
  if (R && P)
    return {
      V: [P.mul(R).sqrt(), "√(P × R)"],
      I: [P.div(R).sqrt(), "√(P / R)"],
    } as const
  return null
}

function readAmount(text: string, lang: string) {
  if (text.length > 20 || /e/i.test(text)) return null
  const options = { allowGrouping: false }
  const local = parseDecimalText(text, lang, options)
  if (local.kind === "valid") return new D(local.value)
  // Accept unambiguous decimal points without reinterpreting a local thousands group.
  if (/^\+?[1-9]\d{0,2}\.\d{3}$/.test(text)) return null
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? new D(decimal.value) : null
}

export function calculate(input: Inputs, selected: Inputs, lang: string) {
  const known: Partial<Record<Field, Decimal>> = {}
  const invalid: Field[] = []
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of fields) {
    const text = input[k].trim()
    if (!text) continue
    const amount = readAmount(text, lang)
    if (!amount || amount.lte(0)) {
      invalid.push(k)
    } else known[k] = amount.mul(factor(k))
  }
  if (invalid.length) return { error: "invalid", invalid } as const
  if (Object.keys(known).length > 2) return { error: "excess" } as const
  const solved = solve(known)
  if (!solved) return {}
  const options = {
    useGrouping: false,
    maximumSignificantDigits: 10,
  }
  const format = new Intl.NumberFormat(lang, options)
  const scientific = new Intl.NumberFormat(lang, {
    ...options,
    notation: "scientific",
  })
  const rows = fields.map((k) => {
    const term = solved[k]
    const n = (term?.[0] ?? known[k]!).div(factor(k)).toSignificantDigits(10)
    return {
      k,
      formula: term?.[1],
      value:
        (n.e < -6 || n.e >= 12 ? scientific : format).format(n.toNumber()) +
        " " +
        selected[k],
    }
  })
  return { rows }
}
