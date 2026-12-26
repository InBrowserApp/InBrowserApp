const localDigits =
  "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙"

export function checkRoutingNumber(input: string) {
  const text = input
    .trim()
    .replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) => String(localDigits.indexOf(d) % 10))
  if (!text) return { status: "empty" } as const
  if (!/^\d[\d\p{Zs}-]*$/u.test(text)) return { status: "characters" } as const
  const digits = text.replace(/\D/g, "")
  if (digits.length !== 9)
    return { status: "length", length: digits.length } as const
  if (text.endsWith("-")) return { status: "characters" } as const
  if (digits === "000000000") return { status: "zeros" } as const
  // ABA Routing Number Policy, section IV. Reserved and internal series are excluded.
  if (!/^(?:0\d|1[0-2]|2[1-9]|3[0-2]|6[1-9]|7[0-2]|80)/.test(digits))
    return { status: "prefix" } as const
  const weights = [3, 7, 1]
  const total = Array.from(digits).reduce(
    (sum, digit, i) => sum + Number(digit) * weights[i % 3]!,
    0
  )
  if (total % 10 !== 0) return { status: "checksum" } as const
  return { status: "pass", digits } as const
}
