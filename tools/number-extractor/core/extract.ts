// Only fixed separators are used. Match strings directly to retain leading zeros
// and avoid precision loss for IDs too long for a JavaScript number.
function decimals(decimal: string, group: string) {
  const digits = String.raw`\p{Nd}`
  const boundary = String.raw`(?<![\p{L}\p{Nd}]\p{M}*)`
  const sign = `(?:${boundary}[+−-])?`
  const integer = `(?:${digits}{1,3}(?:${group}${digits}{3})+(?!${digits})|${digits}+)`
  const fraction = `${decimal}${digits}+`
  return new RegExp(
    `${sign}(?:${integer}(?:${fraction})?|${boundary}${fraction})`,
    "gu"
  )
}

const point = decimals("\\.", ",")
const comma = decimals(",", "\\.")

export const extractors = {
  digits: (text: string) => text.match(/\p{Nd}+/gu) ?? [],
  point: (text: string) => text.match(point) ?? [],
  comma: (text: string) => text.match(comma) ?? [],
}
