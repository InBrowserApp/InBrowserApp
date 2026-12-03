import { CsvRowError, readCsvRows } from "@workspace/record-csv"

import { parseAmount, parseBankAmount, parseDate } from "./amount-date"
import type { DateOrder } from "./amount-date"

export type Source = "stripeCsv" | "bankCsv"
type Problem =
  | "fileError"
  | "invalidCsv"
  | "missingHeader"
  | "noRecords"
  | "bankHeader"
  | "invalidValue"
  | "duplicateTransaction"
  | "inconsistentPayout"

export class InputError extends Error {
  constructor(
    readonly source: Source,
    readonly code: Problem,
    readonly params: Record<string, number | string> = {}
  ) {
    super(code)
  }
}

export type Table = {
  headers: string[]
  rows: { values: string[]; row: number }[]
}

export function readTable(text: string, source: Source): Table {
  if (!text.trim()) throw new InputError(source, "noRecords")
  let data: string[][]
  try {
    data = readCsvRows(text)
  } catch (error) {
    if (!(error instanceof CsvRowError)) throw error
    throw new InputError(source, "invalidCsv", { row: error.row })
  }
  const [rawHeaders = [], ...records] = data
  const headers = rawHeaders.map((name) => name.trim())
  if (
    source === "bankCsv" &&
    headers.some(
      (name) =>
        parseDate(name) || parseDate(name, "dmy") || parseDate(name, "mdy")
    )
  ) {
    throw new InputError(source, "bankHeader")
  }
  const rows = []
  for (const [index, values] of records.entries()) {
    if (values.every((value) => !value.trim())) continue
    const row = index + 2
    if (values.length !== headers.length)
      throw new InputError(source, "invalidCsv", { row })
    rows.push({ values, row })
  }
  if (!rows.length) throw new InputError(source, "noRecords")
  return { headers, rows }
}

export type Payout = {
  id: string
  date: string
  currency: string
  fees: bigint
  refunds: bigint
  net: bigint
  references: Set<string>
}

export type Credit = {
  row: number
  date: string
  currency: string
  amount: bigint
  reference: string
}

const requiredStripe = [
  "automatic_payout_id",
  "balance_transaction_id",
  "currency",
  "reporting_category",
  "gross",
  "fee",
  "net",
] as const

const currencyCode = /^[A-Z]{3}$/

export function readPayouts(table: Table) {
  const names = table.headers.map((name) => name.toLowerCase())
  const dateKey = names.includes("automatic_payout_effective_at")
    ? "automatic_payout_effective_at"
    : "automatic_payout_effective_at_utc"
  const indexes = new Map<string, number>()
  for (const column of [...requiredStripe, dateKey]) {
    const index = names.indexOf(column)
    if (index < 0)
      throw new InputError("stripeCsv", "missingHeader", { column })
    if (index !== names.lastIndexOf(column))
      throw new InputError("stripeCsv", "invalidValue", { column, row: 1 })
    indexes.set(column, index)
  }
  const groups = new Map<string, Payout>()
  const transactions = new Set<string>()
  const references = ["payout_reference_token", "trace_id"].map((key) =>
    names.indexOf(key)
  )
  for (const { row, values } of table.rows) {
    const get = (column: string) => values[indexes.get(column)!]!.trim()
    const id = get("automatic_payout_id")
    const transaction = get("balance_transaction_id")
    const currency = get("currency").toUpperCase()
    const category = get("reporting_category").toLowerCase()
    const date = parseDate(get(dateKey))
    const gross = parseAmount(get("gross"))
    const fee = parseAmount(get("fee"))
    const net = parseAmount(get("net"))
    const invalid = [
      ["automatic_payout_id", !/^po_[A-Za-z0-9]+$/.test(id)],
      ["balance_transaction_id", !transaction],
      ["currency", !currencyCode.test(currency)],
      ["reporting_category", !category],
      [dateKey, !date],
      ["gross", gross === null],
      ["fee", fee === null],
      [
        "net",
        net === null || (gross !== null && fee !== null && gross - fee !== net),
      ],
    ] as const
    const badColumn = invalid.find(([, wrong]) => wrong)?.[0]
    if (badColumn)
      throw new InputError("stripeCsv", "invalidValue", {
        column: badColumn,
        row,
      })
    if (transactions.has(transaction))
      throw new InputError("stripeCsv", "duplicateTransaction", { row })
    transactions.add(transaction)

    const existing = groups.get(id)
    if (
      existing &&
      (existing.currency !== currency || existing.date !== date)
    ) {
      throw new InputError("stripeCsv", "inconsistentPayout", { row })
    }
    const payout = existing ?? {
      id,
      date: date!,
      currency,
      fees: 0n,
      refunds: 0n,
      net: 0n,
      references: new Set<string>([id.toLowerCase()]),
    }
    payout.fees += fee! - (category === "fee" ? gross! : 0n)
    if (category === "refund") payout.refunds += gross!
    payout.net += net!
    for (const index of references) {
      const value = values[index]?.trim().toLowerCase()
      if (value) payout.references.add(value)
    }
    groups.set(id, payout)
  }
  return [...groups.values()]
}

export type BankMapping = {
  date: number
  amount: number
  currency: number
  reference: number
  statementCurrency: string
  dateFormat: DateOrder
}

export function detectBankMapping(
  table: Table,
  statementCurrency: string
): BankMapping {
  const names = table.headers.map((name) =>
    name.toLowerCase().replace(/[\s_-]+/g, " ")
  )
  const index = (...candidates: string[]) => {
    for (const candidate of candidates) {
      const found = names.indexOf(candidate)
      if (found >= 0) return found
    }
    return -1
  }
  return {
    date: index(
      "date",
      "posting date",
      "posted date",
      "transaction date",
      "value date",
      "booking date"
    ),
    amount: index(
      "credit",
      "credit amount",
      "deposit",
      "deposit amount",
      "amount",
      "transaction amount"
    ),
    currency: index("currency", "currency code", "account currency"),
    reference: index(
      "payout id",
      "payout reference token",
      "trace id",
      "reference",
      "reference number",
      "description",
      "memo"
    ),
    statementCurrency,
    dateFormat: "iso",
  }
}

export function readyToReadBank(mapping: BankMapping) {
  return (
    mapping.date >= 0 &&
    mapping.amount >= 0 &&
    (mapping.currency >= 0 || currencyCode.test(mapping.statementCurrency))
  )
}

export function readCredits(table: Table, mapping: BankMapping) {
  const credits: Credit[] = []
  for (const { row, values } of table.rows) {
    const amountText = values[mapping.amount]?.trim() ?? ""
    // Debit rows may have no credit value or use accounting-style negatives.
    if (
      !amountText ||
      amountText.startsWith("-") ||
      (amountText.startsWith("(") && amountText.endsWith(")"))
    )
      continue
    const amount = parseBankAmount(amountText)
    if (amount === null)
      throw new InputError("bankCsv", "invalidValue", {
        column: table.headers[mapping.amount]!,
        row,
      })
    if (amount <= 0n) continue
    const date = parseDate(
      values[mapping.date]?.trim() ?? "",
      mapping.dateFormat
    )
    if (!date)
      throw new InputError("bankCsv", "invalidValue", {
        column: table.headers[mapping.date]!,
        row,
      })
    const currency =
      mapping.currency < 0
        ? mapping.statementCurrency
        : (values[mapping.currency]?.trim().toUpperCase() ?? "")
    if (!currencyCode.test(currency))
      throw new InputError("bankCsv", "invalidValue", {
        column: table.headers[mapping.currency] ?? "currency",
        row,
      })
    credits.push({
      row,
      date,
      currency,
      amount,
      reference: values[mapping.reference]?.trim() ?? "",
    })
  }
  return credits
}
