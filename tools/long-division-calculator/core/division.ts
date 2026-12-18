const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

export function parse(input: string) {
  const text = input.trim()
  if (!text) return null
  if (!/^[0-9０-９٠-٩۰-۹०-९๐-๙]{1,12}$/.test(text)) return "invalid"
  return Number(text.replace(/[^0-9]/g, (d) => String(digits.indexOf(d) % 10)))
}

type Step = {
  part: number
  digit: number
  product: number
  down: string
  remainder: number
}
export function divide(dividend: number, divisor: number) {
  const text = String(dividend)
  const steps: Step[] = []
  let remainder = 0
  // Every partial dividend is at most the original 12-digit integer.
  for (let i = 0; i < text.length; i++) {
    const down = text[i]!
    const part = remainder * 10 + Number(down)
    remainder = part % divisor
    if (!steps.length && part < divisor && i < text.length - 1) continue
    const product = part - remainder
    steps.push({ part, digit: product / divisor, product, down, remainder })
  }
  return {
    dividend,
    divisor,
    quotient: steps.map((step) => step.digit).join(""),
    remainder,
    steps,
  }
}
export type Division = ReturnType<typeof divide>
