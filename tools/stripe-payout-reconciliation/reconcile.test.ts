import { expect, it } from "vitest"

import {
  formatAmount,
  parseAmount,
  parseBankAmount,
  parseDate,
} from "./amount-date"
import {
  InputError,
  detectBankMapping,
  readCredits,
  readPayouts,
  readTable,
} from "./inputs"
import { difference, exportDifferences, reconcile } from "./reconcile"
import { bankSample, stripeSample } from "./sample"

const readStripe = (csv = stripeSample) =>
  readPayouts(readTable(csv, "stripeCsv"))
const readBank = (csv = bankSample) => {
  const table = readTable(csv, "bankCsv")
  return readCredits(table, detectBankMapping(table, "USD"))
}

it("sums signed payout entries in exact major units and compares the Stripe reference", () => {
  const payouts = readStripe()
  expect(
    payouts.map((row) => [row.id, row.net, row.fees, row.refunds])
  ).toEqual([
    ["po_sample1", 96400n, 3600n, -20000n],
    ["po_sample2", 77600n, 2400n, 0n],
    ["po_sample3", 48500n, 1500n, 0n],
  ])
  const results = reconcile(payouts, readBank())
  expect(results.map((row) => row.status)).toEqual([
    "matched",
    "amountMismatch",
    "suggested",
    "unmatchedBank",
  ])
  expect(difference(results[1]!)).toBe(-2000n)
  expect(exportDifferences(results)).not.toContain("po_sample1")
  expect(exportDifferences(results)).toContain(
    "amountMismatch,po_sample2,2026-11-14,USD,77.6,2.4,0,3,2026-11-14,USD,75.6,STRIPE1002,-2"
  )
})

it("links a distinct-currency credit by reference without subtracting amounts", () => {
  const credits = readBank(
    "Date,Amount,Currency,Reference\n2026-11-12,96.40,EUR,PAYMENT STRIPE1001"
  )
  const results = reconcile(readStripe(), credits)
  expect(results[0]?.status).toBe("currencyMismatch")
  expect(difference(results[0]!)).toBeUndefined()
  expect(results.map(({ status }) => status)).toEqual([
    "currencyMismatch",
    "missingBank",
    "missingBank",
  ])
})

it("refuses to assign one bank credit to two equally plausible payouts", () => {
  const [first] = readStripe()
  const credits = readBank("Date,Amount,Currency\n2026-11-12,96.40,USD")
  const results = reconcile(
    [first!, { ...first!, id: "po_other", references: new Set(["po_other"]) }],
    credits
  )
  expect(results.map(({ status }) => status)).toEqual([
    "ambiguous",
    "ambiguous",
    "unmatchedBank",
  ])
})

it("reserves ambiguous reference candidates rather than assigning them by amount", () => {
  const credits = readBank(
    "Date,Amount,Currency,Reference\n2026-11-14,77.60,USD,STRIPE1001\n2026-11-12,96.40,USD,STRIPE1001"
  )
  const result = reconcile(readStripe(), credits)
  expect(result.map((row) => row.status)).toEqual([
    "ambiguous",
    "missingBank",
    "missingBank",
    "unmatchedBank",
    "unmatchedBank",
  ])
})

it("does not suggest deposits explicitly identified as a different payout", () => {
  const credits = readBank(
    "Date,Amount,Currency,Reference\n2026-11-12,96.40,USD,STRIPE po_other"
  )
  expect(reconcile(readStripe(), credits).map((row) => row.status)).toEqual([
    "missingBank",
    "missingBank",
    "missingBank",
    "unmatchedBank",
  ])
})

it("rejects repeated balance transactions or row amounts that cannot reconcile", () => {
  const repeated = stripeSample + stripeSample.split("\n")[1] + "\n"
  expect(() => readStripe(repeated)).toThrow(
    expect.objectContaining({ code: "duplicateTransaction" })
  )
  expect(() => readStripe(stripeSample.replace("116.40", "116.41"))).toThrow(
    expect.objectContaining({
      code: "invalidValue",
      params: { column: "net", row: 2 },
    })
  )
})

it("counts standalone Stripe fees in addition to per-transaction fees", () => {
  const payouts = readStripe(
    stripeSample +
      "po_sample1,2026-11-12,txn_fee1,usd,fee,-1.25,0,-1.25,STRIPE1001\n"
  )
  expect(payouts[0]).toMatchObject({ fees: 4850n, net: 95150n })
})

it("honors the mapped date order and ignores debit records", () => {
  const table = readTable(
    "Posting Date,Amount,Details\n12/11/2026,96.40,STRIPE1001\n13/11/2026,-120,Other",
    "bankCsv"
  )
  expect(() => readCredits(table, detectBankMapping(table, "USD"))).toThrow(
    InputError
  )
  const valid = readTable(
    'Posting Date,Amount,Reference Number\n12/11/2026,96.40,STRIPE1001\n13/11/2026,"(1,200)",Debit',
    "bankCsv"
  )
  const mapping = detectBankMapping(valid, "USD")
  expect(readCredits(valid, { ...mapping, dateFormat: "dmy" })).toMatchObject([
    { row: 2, date: "2026-11-12", amount: 96400n },
  ])
})

it("preserves minor units, checks dates, and escapes bank spreadsheet formulas", () => {
  expect(parseBankAmount("+1,234.567")).toBe(1234567n)
  expect(parseBankAmount("1.234,56")).toBe(1234560n)
  expect(parseBankAmount("1,234")).toBeNull()
  expect(parseAmount("1,234")).toBeNull()
  expect(formatAmount(-1234567n)).toBe("-1234.567")
  expect(parseAmount("1.2345")).toBeNull()
  expect(parseDate("2026-02-29")).toBeNull()
  expect(parseDate("2024-02-29 10:00:00")).toBe("2024-02-29")
  const credits = readBank(
    "Date,Amount,Currency,Reference\n2026-11-22,22,USD,=SUM(1)"
  )
  expect(exportDifferences(reconcile([], credits))).toContain("'=SUM(1)")
  const memo = readBank(
    "Date,Amount,Currency,Reference\n2026-11-22,22,USD,-1-2"
  )
  expect(exportDifferences(reconcile([], memo))).toContain("'-1-2")
})

it("asks for bank headers instead of discarding a headerless first transaction", () => {
  expect(() =>
    readBank("2026-11-10,96.40,USD,STRIPE1001\n2026-11-14,75.60,USD,STRIPE1002")
  ).toThrow(expect.objectContaining({ code: "bankHeader" }))
})
