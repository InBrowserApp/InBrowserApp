import { decodeXML, escapeText } from "entities"

export type Transaction = {
  date: string
  description: string
  amount: string
  currency: string
  account: string
  bank: string
  branch: string
  accountType: string
  type: string
  memo: string
  reference: string
}

export type Statement = { transactions: Transaction[]; incomplete: number }

function elements(source: string, tag: string) {
  const opening = `<(${tag})(?:\\s[^>]*)?>`
  const blocks = Array.from(
    source.matchAll(new RegExp(`${opening}([\\s\\S]*?)</\\1\\s*>`, "gi")),
    (match) => match[2]!
  )
  if (
    blocks.length !== (source.match(new RegExp(opening, "gi"))?.length ?? 0)
  ) {
    throw new Error("Incomplete OFX statement")
  }
  return blocks
}

function field(source: string, name: string) {
  const match = new RegExp(`<${name}\\s*>([^<]*)`, "i").exec(source)
  return decodeXML(match?.[1]?.trim() ?? "")
}

function postedDate(text: string) {
  const match =
    /^(\d{4})(\d{2})(\d{2})(?:\d{2}){0,3}(?:\.\d+)?(?:\[[^\]]+\])?$/.exec(text)
  if (!match) return ""
  const date = `${match[1]}-${match[2]}-${match[3]}`
  const parsed = new Date(date)
  return Number.isNaN(parsed.valueOf()) ||
    parsed.toISOString().slice(0, 10) !== date
    ? ""
    : date
}

function amountText(text: string) {
  return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(text)
    ? text.replace(",", ".")
    : ""
}

export function parseStatement(input: string): Statement {
  const source = input.replace(
    /<!--[\s\S]*?-->|<!\[CDATA\[([\s\S]*?)\]\]>/g,
    (_match, literal: string | undefined) =>
      literal === undefined ? "" : escapeText(literal)
  )
  const roots = elements(source, "OFX")
  if (roots.length !== 1) throw new Error("Invalid OFX statement")
  const transactions: Transaction[] = []
  let incomplete = 0

  for (const statement of elements(roots[0]!, "CCSTMTRS|STMTRS")) {
    const [accountDetails = ""] = elements(statement, "BANKACCTFROM|CCACCTFROM")
    const account = field(accountDetails, "ACCTID")
    const bank = field(accountDetails, "BANKID")
    const currency = field(statement, "CURDEF")
    const branch = field(accountDetails, "BRANCHID")
    const accountType = field(accountDetails, "ACCTTYPE")
    const entries = elements(statement, "BANKTRANLIST").flatMap((list) =>
      elements(list, "STMTTRN")
    )
    if (entries.length !== elements(statement, "STMTTRN").length) {
      throw new Error("Incomplete OFX statement")
    }
    for (const values of entries) {
      const rawDate = field(values, "DTPOSTED")
      const rawAmount = field(values, "TRNAMT")
      const date = postedDate(rawDate)
      const amount = amountText(rawAmount)
      const [amountCurrency] = elements(values, "CURRENCY")
      const memo = field(values, "MEMO")
      if (!date || !amount) incomplete++
      transactions.push({
        date: date || rawDate,
        amount: amount || rawAmount,
        description: field(values, "NAME") || field(values, "PAYEE") || memo,
        currency:
          amountCurrency === undefined
            ? currency
            : field(amountCurrency, "CURSYM"),
        account,
        bank,
        branch,
        accountType,
        type: field(values, "TRNTYPE"),
        memo,
        reference: field(values, "FITID"),
      })
    }
  }
  return { transactions, incomplete }
}
