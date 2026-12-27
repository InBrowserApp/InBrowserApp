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
function divide(n: number, d: number) {
  return d ? n / d : null
}
export function metrics(tn: number, fp: number, fn: number, tp: number) {
  const total = tn + fp + fn + tp
  const recall = divide(tp, tp + fn)
  const specificity = divide(tn, tn + fp)
  return {
    total,
    accuracy: (tp + tn) / total,
    precision: divide(tp, tp + fp),
    recall,
    f1: divide(2 * tp, 2 * tp + fp + fn),
    specificity,
    fpr: divide(fp, tn + fp),
    balanced:
      recall === null || specificity === null
        ? null
        : (recall + specificity) / 2,
  }
}
export function calculate(input: Counts, lang: string) {
  const invalid: Field[] = []
  function read(k: Field) {
    const text = input[k].trim().replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    if (/^\p{Nd}+$/u.test(text) && text.length <= 24) {
      const p = parseDecimalText(text, lang)
      if (p.kind === "valid" && Number(p.value) < 1e12) return Number(p.value)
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
  return { invalid, result: metrics(tn, fp, fn, tp) } as const
}
