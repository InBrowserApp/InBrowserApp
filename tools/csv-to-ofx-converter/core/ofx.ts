import { amountString } from "./amount"
import type { Transaction } from "./transactions"

export type Account = {
  type: "checking" | "savings" | "card"
  currency: string
  id: string
  bank: string
  balance: bigint | null
}

function escape(value: string, length: number) {
  const clean = value.replace(
    // oxlint-disable-next-line eslint/no-control-regex -- XML 1.0 character ranges.
    /[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,
    ""
  )
  return (
    Array.from(clean)
      .slice(0, length)
      .join("")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      // Some OFX readers assume ASCII even when the XML declares UTF-8.
      .replace(
        /[\u0080-\u{10ffff}]/gu,
        (char) => "&#" + char.codePointAt(0) + ";"
      )
  )
}

const ofxDate = (iso: string, time = "120000") => iso.replace(/-/g, "") + time
const status = "<STATUS><CODE>0</CODE><SEVERITY>INFO</SEVERITY></STATUS>"

function idHash(text: string) {
  // FNV-1a 64-bit produces a compact, deterministic identifier on re-export.
  let hash = 0xcbf29ce484222325n
  for (const byte of new TextEncoder().encode(text)) {
    hash = BigInt.asUintN(64, (hash ^ BigInt(byte)) * 0x100000001b3n)
  }
  return hash.toString(16).padStart(16, "0")
}

export function writeOfx(transactions: Transaction[], account: Account) {
  const card = account.type === "card"
  const id = escape(account.id.trim(), 22) || "000000000"
  const bank = escape(account.bank.trim(), 9) || "000000000"
  const acct = card
    ? "<CCACCTFROM><ACCTID>" + id + "</ACCTID></CCACCTFROM>"
    : "<BANKACCTFROM><BANKID>" +
      bank +
      "</BANKID><ACCTID>" +
      id +
      "</ACCTID><ACCTTYPE>" +
      account.type.toUpperCase() +
      "</ACCTTYPE></BANKACCTFROM>"
  const envelope = card ? "CREDITCARDMSGSRSV1" : "BANKMSGSRSV1"
  const response = card ? "CCSTMTTRNRS" : "STMTTRNRS"
  const statement = card ? "CCSTMTRS" : "STMTRS"
  const duplicates = new Map<string, number>()
  let start = transactions[0]!.date
  let end = start
  const entries = transactions.map(({ date, amount, description }) => {
    if (date < start) start = date
    if (date > end) end = date
    const canonical = amountString(amount)
    const hash = idHash(JSON.stringify([date, canonical, description]))
    const count = (duplicates.get(hash) ?? 0) + 1
    duplicates.set(hash, count)
    const name = description
      ? "<NAME>" +
        escape(description, 32) +
        "</NAME><MEMO>" +
        escape(description, 255) +
        "</MEMO>"
      : ""
    return (
      "<STMTTRN><TRNTYPE>" +
      (amount < 0n ? "DEBIT" : "CREDIT") +
      "</TRNTYPE><DTPOSTED>" +
      ofxDate(date) +
      "</DTPOSTED><TRNAMT>" +
      canonical +
      "</TRNAMT><FITID>" +
      hash +
      "-" +
      count +
      "</FITID>" +
      name +
      "</STMTTRN>"
    )
  })
  const closing =
    account.balance === null
      ? ""
      : "<LEDGERBAL><BALAMT>" +
        amountString(account.balance) +
        "</BALAMT><DTASOF>" +
        ofxDate(end) +
        "</DTASOF></LEDGERBAL>"
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?OFX OFXHEADER="200" VERSION="220" SECURITY="NONE" OLDFILEUID="NONE" NEWFILEUID="NONE"?>',
    "<OFX>",
    "<SIGNONMSGSRSV1><SONRS>" +
      status +
      "<DTSERVER>" +
      ofxDate(end) +
      "</DTSERVER><LANGUAGE>ENG</LANGUAGE></SONRS></SIGNONMSGSRSV1>",
    "<" +
      envelope +
      "><" +
      response +
      "><TRNUID>1</TRNUID>" +
      status +
      "<" +
      statement +
      ">",
    "<CURDEF>" + account.currency + "</CURDEF>",
    acct,
    "<BANKTRANLIST><DTSTART>" +
      ofxDate(start, "000000") +
      "</DTSTART><DTEND>" +
      ofxDate(end, "235959") +
      "</DTEND>",
    ...entries,
    "</BANKTRANLIST>",
    closing,
    "</" + statement + "></" + response + "></" + envelope + ">",
    "</OFX>",
  ].join("\r\n")
}
