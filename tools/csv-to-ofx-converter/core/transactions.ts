import { abs, inferDecimal, parseAmount } from "./amount"
import { parseDate } from "./date"
import type { Cell, DateOrder, Decimal, Mapping } from "./data"

export type Transaction = {
  date: string
  amount: bigint
  description: string
  row: number
}

export function hasMapping(mapping: Mapping) {
  return (
    mapping.date >= 0 &&
    (mapping.layout === "signed"
      ? mapping.amount >= 0
      : mapping.out >= 0 || mapping.in >= 0)
  )
}

function splitAmount(
  row: Cell[],
  mapping: Mapping,
  decimal: Decimal,
  hint: "." | "," | ""
) {
  const out = row[mapping.out]
  const income = row[mapping.in]
  const outBlank = !String(out ?? "").trim()
  const inBlank = !String(income ?? "").trim()
  if (outBlank && inBlank) return null
  const debit = outBlank ? 0n : parseAmount(out, decimal, hint)
  const credit = inBlank ? 0n : parseAmount(income, decimal, hint)
  // A statement row represents one transaction direction.
  if (debit === null || credit === null || (debit !== 0n && credit !== 0n))
    return null
  return abs(credit) - abs(debit)
}

export function convertRows(
  rows: Cell[][],
  mapping: Mapping,
  options: {
    header: number
    order: DateOrder
    decimal: Decimal
    reverse: boolean
    date1904?: boolean
  }
) {
  const transactions: Transaction[] = []
  const skipped: { row: number; reason: "badDate" | "badAmount" }[] = []
  let income = 0n
  let out = 0n
  const signed = mapping.layout === "signed"
  const hint =
    options.decimal === "auto"
      ? inferDecimal(
          rows.flatMap((row) =>
            signed ? [row[mapping.amount]] : [row[mapping.out], row[mapping.in]]
          )
        )
      : ""
  rows.forEach((row, index) => {
    if (!row.some((cell) => String(cell ?? "").trim())) return
    const number = options.header + index + 2
    const date = parseDate(row[mapping.date], options.order, options.date1904)
    if (date === null) {
      skipped.push({ row: number, reason: "badDate" })
      return
    }
    const parsed = signed
      ? parseAmount(row[mapping.amount], options.decimal, hint)
      : splitAmount(row, mapping, options.decimal, hint)
    if (parsed === null) {
      skipped.push({ row: number, reason: "badAmount" })
      return
    }
    const amount = signed && options.reverse ? -parsed : parsed
    if (amount < 0n) out -= amount
    else income += amount
    transactions.push({
      date,
      amount,
      row: number,
      description: String(row[mapping.description] ?? "").trim(),
    })
  })
  return { transactions, skipped, income, out, decimalHint: hint }
}
