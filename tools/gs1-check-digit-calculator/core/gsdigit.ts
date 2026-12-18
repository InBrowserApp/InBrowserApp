export const formats = {
  8: { label: "GTIN-8 (EAN-8)", example: "0234567" },
  12: { label: "GTIN-12 (UPC-A)", example: "08404412743" },
  13: { label: "GTIN-13 (EAN-13) / GLN", example: "400638133393" },
  14: { label: "GTIN-14", example: "0952123454321" },
  18: { label: "SSCC-18", example: "12345678901234567" },
} as const

export type Length = keyof typeof formats

function checkDigit(body: string) {
  let sum = 0
  for (let i = 0; i < body.length; i++) {
    sum += Number(body[i]) * ((body.length - i) % 2 ? 3 : 1)
  }
  return String((10 - (sum % 10)) % 10)
}

export function inspectCode(code: string, length: Length) {
  if (!/^[0-9]+$/.test(code)) return { status: "digits" } as const
  if (code.length !== length && code.length !== length - 1)
    return { status: "length" } as const
  const body = code.slice(0, length - 1)
  const digit = checkDigit(body)
  const completed = body + digit
  if (code.length === length && code !== completed)
    return { status: "mismatch", digit } as const
  return {
    status: code === completed ? "valid" : "added",
    digit,
    completed,
  } as const
}
