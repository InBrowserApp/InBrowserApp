const maxColumn = 16384
const maxRow = 1048576
const maxLength = 262144

function numberOf(token: string) {
  if (/^[1-9][0-9]{0,4}$/.test(token)) return Number(token)
  const match = /^\$?([A-Za-z]{1,3})(?:\$?([1-9][0-9]{0,6}))?$/.exec(token)
  if (!match || Number(match[2] ?? 1) > maxRow) return 0
  let value = 0
  for (const letter of match[1]!.toUpperCase()) {
    value = value * 26 + letter.charCodeAt(0) - 64
  }
  return value
}

function lettersOf(value: number) {
  let letters = ""
  while (value > 0) {
    value--
    letters = String.fromCharCode(65 + (value % 26)) + letters
    value = Math.floor(value / 26)
  }
  return letters
}

export function convert(source: string) {
  if (source.length > maxLength) return { error: "large" } as const
  const tokens = source
    .replace(/[！-～]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(digit) % 10)
    )
    .split(/[\s,;،؛、]+/, maxColumn + 2)
    .filter(Boolean)
  if (tokens.length > maxColumn) return { error: "large" } as const
  const numbers: number[] = []
  for (const token of tokens) {
    const value = numberOf(token)
    if (!value || value > maxColumn)
      return { error: "invalid", position: numbers.length + 1, token } as const
    numbers.push(value)
  }
  return {
    count: numbers.length,
    letters: numbers.map(lettersOf).join("\n"),
    numbers: numbers.join("\n"),
    indexes: numbers.map((n) => n - 1).join("\n"),
  }
}
