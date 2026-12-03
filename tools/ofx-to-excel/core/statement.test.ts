import { expect, it } from "vitest"
import { example } from "../example"
import { parseStatement } from "./statement"

it("reads unclosed OFX 1.x leaves without changing posted dates, signs, or identifiers", () => {
  const result = parseStatement(example)
  expect(result.incomplete).toBe(0)
  expect(result.transactions).toHaveLength(4)
  expect(result.transactions[0]).toEqual({
    date: "2026-11-03",
    description: "Market Street Grocery",
    amount: "-42.80",
    currency: "USD",
    account: "008412",
    bank: "012345678",
    branch: "",
    accountType: "CHECKING",
    type: "DEBIT",
    memo: "",
    reference: "001",
  })
})

it("keeps multiple statements and text from XML entities and CDATA", () => {
  const result = parseStatement(`<?xml version="1.0" encoding="UTF-8"?>
    <OFX xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
      <!-- <STMTTRN> -->
      <CCSTMTRS><CURDEF>EUR</CURDEF><CCACCTFROM><ACCTID>0004</ACCTID></CCACCTFROM>
        <BANKTRANLIST><STMTTRN><DTPOSTED>20261201[+1:CET]</DTPOSTED><TRNAMT>-2,50</TRNAMT>
          <CURRENCY><CURSYM>GBP</CURSYM></CURRENCY><NAME>A &amp; B</NAME><MEMO><![CDATA[Literal </STMTTRN> and &amp;]]></MEMO>
        </STMTTRN></BANKTRANLIST>
      </CCSTMTRS>
      <STMTRS><CURDEF>CAD</CURDEF><BANKTRANLIST>
        <STMTTRN><DTPOSTED>2026120214</DTPOSTED><TRNAMT>+10</TRNAMT><PAYEE>Payee name</PAYEE><ORIGCURRENCY><CURSYM>USD</CURSYM></ORIGCURRENCY></STMTTRN>
        <STMTTRN><DTPOSTED>20261131</DTPOSTED><MEMO>Memo alone</MEMO><BANKACCTTO><ACCTID>recipient</ACCTID></BANKACCTTO></STMTTRN>
        <STMTTRN><DTPOSTED>20269999</DTPOSTED><TRNAMT>1e6</TRNAMT></STMTTRN>
        <STMTTRN><DTPOSTED>20261201</DTPOSTED><TRNAMT>1e6</TRNAMT></STMTTRN>
        <STMTTRN><DTPOSTED>unknown</DTPOSTED><TRNAMT>5</TRNAMT><CURRENCY></CURRENCY></STMTTRN>
      </BANKTRANLIST></STMTRS>
    </OFX>`)
  expect(result.incomplete).toBe(4)
  expect(result.transactions).toMatchObject([
    {
      date: "2026-12-01",
      amount: "-2.50",
      account: "0004",
      bank: "",
      description: "A & B",
      currency: "GBP",
      memo: "Literal </STMTTRN> and &amp;",
    },
    {
      date: "2026-12-02",
      amount: "+10",
      account: "",
      description: "Payee name",
      currency: "CAD",
    },
    { date: "20261131", amount: "", account: "", description: "Memo alone" },
    { date: "20269999", amount: "1e6" },
    { date: "2026-12-01", amount: "1e6" },
    { date: "unknown", amount: "5", currency: "" },
  ])
})

it("distinguishes empty statements, invalid files, and truncated transaction lists", () => {
  expect(
    parseStatement("<OFX><STMTRS></STMTRS></OFX>").transactions
  ).toHaveLength(0)
  expect(() => parseStatement("Invoice 1000")).toThrow("Invalid OFX statement")
  expect(() =>
    parseStatement(
      "<OFX><STMTRS><BANKTRANLIST><STMTTRN><DTPOSTED>20260101</BANKTRANLIST></STMTRS></OFX>"
    )
  ).toThrow("Incomplete OFX statement")
})

it("rejects a malformed second account section rather than exporting only the first", () => {
  const mixed = example.replace(
    "</OFX>",
    "<CCSTMTRS><BANKTRANLIST></BANKTRANLIST></OFX>"
  )
  expect(() => parseStatement(mixed)).toThrow("Incomplete OFX statement")
})

it("rejects transactions misplaced outside a list instead of omitting them", () => {
  const outside = example.replace(
    "</OFX>",
    "<CCSTMTRS><BANKTRANLIST></BANKTRANLIST><STMTTRN><TRNAMT>-1</STMTTRN></CCSTMTRS></OFX>"
  )
  expect(() => parseStatement(outside)).toThrow("Incomplete OFX statement")
})
