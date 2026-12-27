import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["tn", "fp", "fn", "tp"] as const
export type Field = (typeof fields)[number]
export type Counts = Record<Field, string>

export function pasteTable(text: string): Counts | null {
  // Printed NumPy arrays use whitespace, while nested lists use commas.
  const trimmed = text.trim()
  if (trimmed.startsWith("[")) {
    const matrix =
      trimmed.match(
        /^\[\s*\[\s*(\d+)\s+(\d+)\s*\]\s+\[\s*(\d+)\s+(\d+)\s*\]\s*\]$/
      ) ??
      trimmed.match(
        /^\[\s*\[\s*(\d+)\s*,\s*(\d+)\s*\]\s*,\s*\[\s*(\d+)\s*,\s*(\d+)\s*\]\s*\]$/
      )
    if (!matrix) return null
    return { tn: matrix[1]!, fp: matrix[2]!, fn: matrix[3]!, tp: matrix[4]! }
  }
  const rows = text.replace(/(?:\r\n?|\n)$/, "").split(/\r\n?|\n/, 3)
  const separator = text.includes("\t") ? "\t" : ","
  const [first, second] = rows.map((row) =>
    row.split(separator, 3).map((cell) => cell.trim())
  )
  if (rows.length !== 2 || first?.length !== 2 || second?.length !== 2)
    return null
  return { tn: first[0]!, fp: first[1]!, fn: second[0]!, tp: second[1]! }
}

function metrics(tn: bigint, fp: bigint, fn: bigint, tp: bigint, lang: string) {
  const pct = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function percent(n: bigint, d: bigint) {
    if (!d) return null
    // Round in hundredths of a percent before converting to floating point.
    const scaled = n * 10000n
    if (n > 0n && scaled < d) return "< " + pct.format(0.0001)
    if (n < d && scaled > 9999n * d) return "> " + pct.format(0.9999)
    return pct.format(Number((scaled + d / 2n) / d) / 10000)
  }
  const positives = tp + fn
  const negatives = tn + fp
  const total = positives + negatives
  return {
    total: total.toLocaleString(lang),
    accuracy: percent(tp + tn, total),
    precision: percent(tp, tp + fp),
    recall: percent(tp, positives),
    f1: percent(2n * tp, 2n * tp + fp + fn),
    specificity: percent(tn, negatives),
    fpr: percent(fp, negatives),
    // Average recall and specificity without rounding either one first.
    balanced: percent(
      tp * negatives + tn * positives,
      2n * positives * negatives
    ),
  }
}
export function calculate(input: Counts, lang: string) {
  const invalid: Field[] = []
  function read(k: Field) {
    const text = input[k].trim().replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    if (/^\p{Nd}+$/u.test(text) && text.length <= 24) {
      const p = parseDecimalText(text, lang)
      if (p.kind === "valid" && Number(p.value) < 1e12) return BigInt(p.value)
    }
    invalid.push(k)
    return undefined
  }
  const tn = read("tn"),
    fp = read("fp"),
    fn = read("fn"),
    tp = read("tp")
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (
    tn === undefined ||
    fp === undefined ||
    fn === undefined ||
    tp === undefined
  )
    return { invalid, error: "empty" } as const
  if (!(tn + fp + fn + tp)) return { invalid, error: "zero" } as const
  return { invalid, result: metrics(tn, fp, fn, tp, lang) } as const
}
