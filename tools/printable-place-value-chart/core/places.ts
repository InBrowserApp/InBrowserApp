export const wholePlaces = [
  "millions",
  "hundredThousands",
  "tenThousands",
  "thousands",
  "hundreds",
  "tens",
  "ones",
] as const
export const decimalPlaces = ["tenths", "hundredths", "thousandths"] as const

const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

export function chart(
  raw: string,
  whole: number,
  fraction: number,
  lang: string
) {
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : lang, {
    useGrouping: false,
  })
  const mark = fmt
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  // Work with strings so zeros on either side survive unchanged.
  const value = raw
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
    .replace(/[．，]/g, (c) => c.normalize("NFKC"))
  const [left = "", right = "", extra] = value.split(mark, 3)
  const error =
    value &&
    (extra !== undefined ||
      !left ||
      value.endsWith(mark) ||
      /\D/.test(left + right))
      ? "format"
      : left.length > whole || right.length > fraction
        ? "range"
        : null
  const places = [
    ...wholePlaces.slice(-whole),
    ...decimalPlaces.slice(0, fraction),
  ]
  const aligned = left.padStart(whole)
  const columns = places.map((key, i) => {
    const digit = i < whole ? aligned[i]!.trim() : right[i - whole]
    return {
      key,
      label: fmt.format(10 ** (whole - i - 1)),
      digit: !error && digit ? fmt.format(Number(digit)) : "",
    }
  })
  return { columns, error, mark, example: fmt.format(305.07) } as const
}
