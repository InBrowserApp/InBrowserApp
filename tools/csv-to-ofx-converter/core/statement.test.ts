import { describe, expect, it } from "vitest"
import { amountString, formatAmount, inferDecimal, parseAmount } from "./amount"
import { readCsv } from "./csv"
import { findHeader, sampleRows, tableFor } from "./data"
import { detectDateOrder, parseDate } from "./date"
import { writeOfx } from "./ofx"
import { convertRows, hasMapping } from "./transactions"
import type { Mapping } from "./data"
import type { Account } from "./ofx"
import type { Transaction } from "./transactions"

const bytes = (value: string) => new TextEncoder().encode(value).buffer
const mapping = tableFor(sampleRows, 0).mapping
const options = {
  header: 0,
  order: "day",
  decimal: "auto",
  reverse: false,
} as const

describe("CSV statement data", () => {
  it("preserves column positions, quotes, newlines, and the header after a bank preamble", () => {
    const text =
      "Report\n".repeat(12) +
      'Date;Description;Amount\n2026-04-01;"Invoice; A\nPaid";42,35\n'
    const { rows } = readCsv(bytes(text))[0]!
    const header = findHeader(rows)
    expect(header).toBe(12)
    const table = tableFor(rows, header)
    expect(table.mapping).toMatchObject({ date: 0, description: 1, amount: 2 })
    expect(
      convertRows(table.entries, table.mapping, { ...options, header })
    ).toMatchObject({
      transactions: [
        {
          row: 14,
          date: "2026-04-01",
          description: "Invoice; A\nPaid",
          amount: 4235000000n,
        },
      ],
    })
  })

  it("recognizes tab separation and sep hints while preserving spreadsheet row numbers", () => {
    expect(
      readCsv(bytes("Date\tDescription\tAmount\n2026-04-01\tA\t12"))[0]?.rows[1]
    ).toEqual(["2026-04-01", "A", "12"])
    expect(
      readCsv(bytes("sep=;\r\nDate;Amount\r\n2026-04-01;40"))[0]?.rows
    ).toEqual([[""], ["Date", "Amount"], ["2026-04-01", "40"]])
  })

  it("recognizes common translated headings and keeps nameless columns addressable", () => {
    const { headers, mapping } = tableFor(
      [["거래일", undefined, "적요", "출금", "입금"]],
      0
    )
    expect(headers[1]).toBe("")
    expect(mapping).toEqual({
      date: 0,
      description: 2,
      layout: "split",
      amount: -1,
      out: 3,
      in: 4,
    })
    expect(
      tableFor([["Fecha", "Descripción", "Importe"]], 0).mapping.description
    ).toBe(1)
    expect(findHeader([[], ["Name", "Value"], ["Water", "23"]])).toBe(1)
    expect(findHeader([[], [""]])).toBe(0)
    expect(tableFor([], 0).headers).toEqual([])
  })

  it("decodes UTF-16 and locale-typical legacy files", () => {
    const le = Uint8Array.from([0xff, 0xfe, 65, 0, 44, 0, 66, 0]).buffer
    const be = Uint8Array.from([0xfe, 0xff, 0, 65, 0, 44, 0, 66]).buffer
    expect(readCsv(le)[0]?.rows).toEqual([["A", "B"]])
    expect(readCsv(be)[0]?.rows).toEqual([["A", "B"]])
    expect(
      readCsv(Uint8Array.from([0x63, 0x61, 0x66, 0xe9]).buffer)[0]?.rows
    ).toEqual([["café"]])
    expect(
      readCsv(Uint8Array.from([0xc8, 0xd5, 0xc6, 0xda]).buffer, "zh-CN")[0]
        ?.rows
    ).toEqual([["日期"]])
    expect(() => readCsv(bytes("X\0Y"))).toThrow("Invalid CSV")
    expect(() => readCsv(bytes('Date,Amount\n"open,3'))).toThrow(
      "Invalid CSV quoting"
    )
  })
})

describe("statement dates", () => {
  it.each([
    ["2026-04-01T14:00:00+10:00", "day", undefined, "2026-04-01"],
    ["2026年4月9日", "day", undefined, "2026-04-09"],
    [20260403, "month", undefined, "2026-04-03"],
    ["03/04/26", "day", undefined, "2026-04-03"],
    ["03/04/80", "month", undefined, "1980-03-04"],
    ["2024-02-29", "day", undefined, "2024-02-29"],
    ["2023-02-29", "day", undefined, null],
    ["0000-01-01", "day", undefined, null],
    ["34/01/2026", "day", undefined, null],
    ["invalid", "day", undefined, null],
    [undefined, "day", undefined, null],
    [59.9, "day", false, "1900-02-28"],
    [60, "day", false, null],
    [61, "day", false, "1900-03-01"],
    [0, "day", true, "1904-01-01"],
    [0, "day", false, null],
    [Infinity, "day", false, null],
    [2958465, "day", true, null],
    [2958466, "day", false, null],
  ] as const)(
    "maps %s to a calendar date with %s order",
    (value, order, date1904, expected) => {
      expect(parseDate(value, order, date1904)).toBe(expected)
    }
  )

  it("uses the file's unambiguous dates and falls back to local order", () => {
    expect(detectDateOrder([3, "2026-01-01", "31/03/2026"], "en")).toBe("day")
    expect(detectDateOrder(["03/31/2026"], "fr")).toBe("month")
    expect(detectDateOrder(["03/04/2026"], "en")).toBe("month")
    expect(detectDateOrder(["03/31/2026", "31/03/2026"], "fr")).toBe("day")
  })
})

describe("statement amounts", () => {
  it.each([
    ["−$1,500.03", "auto", "-1500.03"],
    ["12$50", "auto", null],
    ["1,2€30", "auto", null],
    ["( £ 1,234.50 )", "auto", "-1234.50"],
    ["30,60 €", "auto", "30.60"],
    ["€1.234,56", "auto", "1234.56"],
    ["(3 000,01)", "comma", "-3000.01"],
    ["20.00 DR", "auto", "-20.00"],
    ["25,20 CR", "auto", "25.20"],
    ["10-", "auto", "-10.00"],
    ["5+", "auto", "5.00"],
    ["1'234.50", "dot", "1234.50"],
    ["1’234.50", "dot", "1234.50"],
    ["0.005", "auto", "0.005"],
    ["0,500", "auto", "0.50"],
    ["1,234,567", "auto", "1234567.00"],
    [".75", "auto", "0.75"],
    [".00000001", "auto", "0.00000001"],
    [0.125, "comma", "0.125"],
    ["(42", "dot", null],
    ["(42 DR)", "dot", null],
    ["+42-", "dot", null],
    ["1.234.56", "dot", null],
    ["12,34", "dot", null],
    ["100.", "dot", null],
    ["1.123456789", "dot", null],
    ["123456789012345678901234567890123", "auto", null],
    ["−", "auto", null],
    [undefined, "auto", null],
  ] as const)("reads %s in %s mode", (raw, decimal, expected) => {
    const parsed = parseAmount(raw, decimal)
    expect(parsed === null ? null : amountString(parsed)).toBe(expected)
  })

  it("uses other amounts to resolve an ambiguous three-digit fractional part", () => {
    expect(inferDecimal(["", 20, "1.250", "0.25"])).toBe(".")
    expect(inferDecimal(["1.25", "2,50"])).toBe("")
    expect(parseAmount("1.250", "auto", ".")).toBe(125000000n)
    expect(parseAmount("1,250", "auto", ".")).toBe(125000000000n)
    expect(parseAmount("1.250.000", "auto", ".")).toBe(125000000000000n)
    expect(formatAmount(123456700000n, "de", true)).toBe("+1.234,567")
    expect(formatAmount(0n, "en", true)).toBe("0.00")
    expect(formatAmount(-800000000n, "en")).toBe("−8.00")
  })
})

describe("transaction mapping", () => {
  it("checks mapping completeness for each amount layout", () => {
    expect(hasMapping(mapping)).toBe(true)
    expect(hasMapping({ ...mapping, date: -1 })).toBe(false)
    expect(hasMapping({ ...mapping, amount: -1 })).toBe(false)
    expect(hasMapping({ ...mapping, layout: "split" })).toBe(false)
    expect(hasMapping({ ...mapping, layout: "split", out: 1 })).toBe(true)
    expect(hasMapping({ ...mapping, layout: "split", in: 1 })).toBe(true)
  })

  it("keeps exact totals, supports sign correction, and reports invalid rows", () => {
    const result = convertRows(
      [
        [undefined],
        ["bad date", "A", "9.10"],
        ["03/04/2026", "B", "+0.20"],
        ["04/04/2026", "C", "bad amount"],
        ["05/04/2026", "D", "-0.10"],
        ["06/04/2026", "", "0.005"],
      ],
      mapping,
      { ...options, header: 2, reverse: true }
    )
    expect(result.income).toBe(10000000n)
    expect(result.out).toBe(20500000n)
    expect(result.transactions.map((t) => [t.date, t.amount])).toEqual([
      ["2026-04-03", -20000000n],
      ["2026-04-05", 10000000n],
      ["2026-04-06", -500000n],
    ])
    expect(result.skipped).toEqual([
      { row: 5, reason: "badDate" },
      { row: 7, reason: "badAmount" },
    ])
  })

  it("normalizes single-direction debit and credit fields", () => {
    const split: Mapping = {
      date: 0,
      description: -1,
      layout: "split",
      amount: -1,
      out: 1,
      in: 2,
    }
    const result = convertRows(
      [
        [0, "-23.50", "0"],
        [1, "", "-32.10"],
        [2, "oops", "5"],
        [3, "0", "oops"],
        [4, "14", "12"],
        [5, "", ""],
        [6, "0", ""],
      ],
      split,
      { ...options, reverse: true, decimal: "dot", date1904: true }
    )
    expect(result.transactions).toEqual([
      { date: "1904-01-01", amount: -2350000000n, description: "", row: 2 },
      { date: "1904-01-02", amount: 3210000000n, description: "", row: 3 },
      { date: "1904-01-07", amount: 0n, description: "", row: 8 },
    ])
    expect(result.skipped).toHaveLength(4)
  })
})

describe("OFX download", () => {
  const account = {
    type: "checking",
    currency: "GBP",
    id: "A&<",
    bank: "123",
    balance: 100000000n,
  } as const
  const transaction: Transaction = {
    date: "2026-04-03",
    amount: -1020000000n,
    description: "茶 & <Cake>\0",
    row: 4,
  }

  function xml(transactions: Transaction[], settings: Account) {
    return new DOMParser().parseFromString(
      writeOfx(transactions, settings).replace(/<\?OFX[^?]*\?>/, ""),
      "text/xml"
    )
  }

  it("writes signed transactions, valid XML text, date bounds and stable IDs for duplicates", () => {
    const transactions = [
      transaction,
      { ...transaction, row: 5 },
      {
        ...transaction,
        date: "2026-04-01",
        amount: 1n,
        description: "",
        row: 6,
      },
      { ...transaction, date: "2026-04-15", amount: 0n, row: 7 },
    ]
    const file = xml(transactions, account)
    expect(file.querySelector("parsererror")).toBeNull()
    expect(file.querySelector("CURDEF")?.textContent).toBe("GBP")
    expect(file.querySelector("BANKID")?.textContent).toBe("123")
    expect(file.querySelector("ACCTID")?.textContent).toBe("A&<")
    expect(file.querySelector("BALAMT")?.textContent).toBe("1.00")
    expect(file.querySelector("NAME")?.textContent).toBe("茶 & <Cake>")
    expect(file.querySelector("DTSTART")?.textContent).toBe("20260401000000")
    expect(file.querySelector("DTEND")?.textContent).toBe("20260415235959")
    expect(
      Array.from(file.querySelectorAll("TRNAMT"), (node) => node.textContent)
    ).toEqual(["-10.20", "-10.20", "0.00000001", "0.00"])
    expect(
      new Set(
        Array.from(file.querySelectorAll("FITID"), (node) => node.textContent)
      ).size
    ).toBe(4)
    expect(writeOfx(transactions, account)).toBe(
      writeOfx(transactions, account)
    )
  })

  it("writes a card statement without inventing an unknown balance", () => {
    const file = xml([transaction], {
      ...account,
      id: "",
      bank: "",
      type: "card",
      balance: null,
    })
    expect(file.querySelector("CCSTMTRS CCACCTFROM ACCTID")?.textContent).toBe(
      "000000000"
    )
    expect(file.querySelector("BANKID, LEDGERBAL")).toBeNull()
    expect(
      xml([transaction], {
        ...account,
        bank: "",
        type: "savings",
      }).querySelector("BANKID")?.textContent
    ).toBe("000000000")
  })
})
