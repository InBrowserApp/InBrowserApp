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
