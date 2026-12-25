import type english from "../messages/en.json"

export const groups = ["all", "printable", "controls"] as const
export type Group = (typeof groups)[number]
type Names = typeof english.names
const labels: (keyof Names)[] = [
  "NUL",
  "SOH",
  "STX",
  "ETX",
  "EOT",
  "ENQ",
  "ACK",
  "BEL",
  "BS",
  "HT",
  "LF",
  "VT",
  "FF",
  "CR",
  "SO",
  "SI",
  "DLE",
  "DC1",
  "DC2",
  "DC3",
  "DC4",
  "NAK",
  "SYN",
  "ETB",
  "CAN",
  "EM",
  "SUB",
  "ESC",
  "FS",
  "GS",
  "RS",
  "US",
  "SP",
]
export const codes = Array.from({ length: 128 }, (_, code) => {
  const symbol = code === 127 ? "DEL" : labels[code]
  return {
    code,
    symbol,
    character: symbol ?? String.fromCharCode(code),
    printable: code >= 32 && code <= 126,
    hex: code.toString(16).toUpperCase().padStart(2, "0"),
    octal: code.toString(8).padStart(3, "0"),
    binary: code.toString(2).padStart(8, "0"),
  }
})

export function lookup(
  query: string,
  group: Group,
  names: Names,
  lang: string
) {
  const text = query.length === 1 ? query : query.trim()
  const rows = codes.filter(
    (row) => group === "all" || row.printable === (group === "printable")
  )
  if (!text) return rows
  if (/^(?:\d+|0x[\da-f]+|0o[0-7]+|0b[01]+)$/i.test(text)) {
    const code = Number(text)
    return rows.filter((row) => row.code === code)
  }
  if ((text.length === 1 && text.charCodeAt(0) < 128) || /^'.'$/.test(text)) {
    const code = text.charCodeAt(text.length === 1 ? 0 : 1)
    return rows.filter((row) => row.code === code)
  }
  const mnemonic = text.toUpperCase()
  if (Object.hasOwn(names, mnemonic))
    return rows.filter((row) => row.symbol === mnemonic)
  const term = text.toLocaleLowerCase(lang)
  return rows.filter(
    ({ symbol }) =>
      symbol && names[symbol].toLocaleLowerCase(lang).includes(term)
  )
}
