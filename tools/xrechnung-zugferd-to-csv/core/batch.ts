import { openInvoice } from "@workspace/e-invoice"
import type { Invoice } from "@workspace/e-invoice"
import { writeCsv } from "@workspace/record-csv"
import type { Messages } from "../types"

export const columns = [
  "number",
  "issueDate",
  "seller",
  "documentType",
  "currency",
  "netTotal",
  "vatAmount",
  "grossTotal",
  "amountDue",
  "source",
] as const

type Column = (typeof columns)[number]

function invoiceRow(source: string, invoice: Invoice) {
  const { netTotal, vatAmount, grossTotal, amountDue } = invoice.totals
  return {
    number: invoice.number,
    issueDate: invoice.issueDate.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3"),
    seller: invoice.seller.name,
    documentType: invoice.creditNote
      ? ("creditNote" as const)
      : ("invoice" as const),
    currency: invoice.currency,
    netTotal,
    vatAmount,
    grossTotal,
    amountDue,
    source,
  }
}

type Row = ReturnType<typeof invoiceRow>
type Failure = Extract<
  Awaited<ReturnType<typeof openInvoice>>,
  { error: string }
>

export async function readBatch(
  files: File[],
  signal: AbortSignal,
  onProgress: (current: number) => void
) {
  const rows: Row[] = []
  const skipped: (Failure & { source: string })[] = []
  for (const [index, file] of files.entries()) {
    if (signal.aborted) break
    onProgress(index + 1)
    const result = await openInvoice(file, signal)
    if (signal.aborted) break
    if ("error" in result) skipped.push({ source: file.name, ...result })
    else rows.push(invoiceRow(file.name, result.invoice))
  }
  return { rows, skipped }
}

export type Batch = Awaited<ReturnType<typeof readBatch>>

export function cellValue(row: Row, column: Column, messages: Messages) {
  return column === "documentType" ? messages[row.documentType] : row[column]
}

export function batchCsv(rows: Row[], messages: Messages) {
  const csv = writeCsv(
    columns.map((column) => messages[column]),
    rows.map((row) => columns.map((column) => cellValue(row, column, messages)))
  )
  return new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" })
}
