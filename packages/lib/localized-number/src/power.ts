import { parseDecimalText } from "./parse"

const raised = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺"
const plain = "0123456789-+"

export function normalizePower(text: string) {
  const normalized = text.replaceAll("−", "-")
  const [base = "", power, extra] = normalized.split(/[×xX*·]/, 3)
  if (extra !== undefined) return null
  const match =
    /^([+-]?)(?:10|١٠|१०)(?:\s*\^\s*([+-]?\p{Nd}+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/u.exec(
      (power ?? base).trim()
    )
  if (!match) return power === undefined ? base : null
  if (power !== undefined && (match[1] || /[eE]/.test(base))) return null
  const coefficient = power === undefined ? match[1] + "1" : base.trim()
  const exponent =
    match[2] ?? Array.from(match[3]!, (c) => plain[raised.indexOf(c)]).join("")
  return coefficient + "e" + exponent
}

export function superscript(power: number) {
  return Array.from(String(power), (c) => raised[plain.indexOf(c)]).join("")
}

// Both gravity calculators accept signed powers of ten up to ±100.
export function parsePowerField(
  raw: string,
  lang: string,
  editing: boolean,
  maxLength: number
) {
  if (raw.length > maxLength) return { kind: "limit" } as const
  const text =
    normalizePower(
      raw.replace(/[０-９Ｅｅ＋－．，]/g, (c) => c.normalize("NFKC"))
    ) ?? ""
  if (editing && /^(?:[+-][.,٫]?|[.,٫])$/.test(text))
    return { kind: "partial" } as const
  const partial = editing && /[eE][+-]?$/.test(text)
  const parsed = parseDecimalText(partial ? text + "0" : text, lang, {
    allowGrouping: false,
    allowOutOfRange: true,
  })
  if (parsed.kind !== "valid") return { kind: "invalid" } as const
  if (partial) return { kind: "partial" } as const
  const exponent = parsed.value.split(/[Ee]/)[1]
  if (exponent && Math.abs(Number(exponent)) > 100)
    return { kind: "limit" } as const
  return parsed
}
