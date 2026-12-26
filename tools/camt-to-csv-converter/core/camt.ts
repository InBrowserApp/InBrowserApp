import { writeCsv } from "@workspace/record-csv"

const columns = [
  "date",
  "valueDate",
  "amount",
  "currency",
  "account",
  "party",
  "memo",
  "reference",
  "status",
] as const
type Column = (typeof columns)[number]
type Entry = Record<Column, string>
export type Problem = "invalid" | "empty" | "limit"
const maxSize = 8 * 1024 * 1024

// Only direct children in the message namespace. Nested amounts may be in other currencies.
function children(node: Element, name: string) {
  return Array.from(node.children).filter(
    (el) => el.localName === name && el.namespaceURI === node.namespaceURI
  )
}
function text(node: Element, ...path: string[]): string {
  for (const name of path) {
    const next = children(node, name)[0]
    if (!next) return ""
    node = next
  }
  return node.textContent.trim()
}

export function parseStatement(xml: string): Entry[] | Problem {
  if (/<!DOCTYPE/i.test(xml)) return "invalid"
  const doc = new DOMParser().parseFromString(xml, "application/xml")
  const root = doc.documentElement
  if (
    root.localName !== "Document" ||
    !/^urn:iso:std:iso:20022:tech:xsd:camt\.053\.001\.\d{2}$/.test(
      root.namespaceURI ?? ""
    ) ||
    doc.getElementsByTagName("parsererror").length
  )
    return "invalid"
  const messages = children(root, "BkToCstmrStmt")
  if (messages.length !== 1) return "invalid"
  const statements = children(messages[0]!, "Stmt")
  if (!statements.length) return "invalid"
  const rows: Entry[] = []
  let repeated = 0
  for (const stmt of statements) {
    const account =
      text(stmt, "Acct", "Id", "IBAN") || text(stmt, "Acct", "Id", "Othr", "Id")
    for (const entry of children(stmt, "Ntry")) {
      repeated += account.length
      if (rows.length >= 20000 || repeated > maxSize) return "limit"
      const amounts = children(entry, "Amt")
      const directions = children(entry, "CdtDbtInd")
      if (!account || amounts.length !== 1 || directions.length !== 1)
        return "invalid"
      const value = text(amounts[0]!)
      const currency = amounts[0]!.getAttribute("Ccy") ?? ""
      const direction = text(directions[0]!)
      if (
        !/^\d+(?:\.\d+)?$/.test(value) ||
        !/^[A-Z]{3}$/.test(currency) ||
        !["CRDT", "DBIT"].includes(direction)
      )
        return "invalid"
      const debit = direction === "DBIT"
      const names: string[] = [],
        details: string[] = []
      for (const group of children(entry, "NtryDtls")) {
        for (const tx of children(group, "TxDtls")) {
          const side = text(tx, "CdtDbtInd") || direction
          if (side !== "CRDT" && side !== "DBIT") return "invalid"
          const party = side === "DBIT" ? "Cdtr" : "Dbtr"
          names.push(
            text(tx, "RltdPties", party, "Pty", "Nm") ||
              text(tx, "RltdPties", party, "Nm")
          )
          for (const info of children(tx, "RmtInf")) {
            for (const line of children(info, "Ustrd")) details.push(text(line))
            for (const line of children(info, "Strd"))
              details.push(text(line, "CdtrRefInf", "Ref"))
          }
          details.push(text(tx, "AddtlTxInf"))
        }
      }
      details.push(text(entry, "AddtlNtryInf"))
      rows.push({
        account,
        date: text(entry, "BookgDt"),
        valueDate: text(entry, "ValDt"),
        amount: (debit ? "-" : "") + value,
        currency,
        party: names.filter(Boolean).join(" · "),
        memo: details.filter(Boolean).join(" · "),
        reference: text(entry, "AcctSvcrRef") || text(entry, "NtryRef"),
        status: text(entry, "Sts"),
      })
    }
  }
  return rows.length ? rows : "empty"
}

export async function readCamt(file: File) {
  if (file.size > maxSize) return "limit" as const
  const xml = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  const rows = parseStatement(xml)
  return typeof rows === "string" ? rows : { name: file.name, rows }
}
export function csv(rows: Entry[], labels: Record<Column, string>) {
  // Other spreadsheet locales may split a field again at semicolons or tabs.
  const guard = (value: string) =>
    value.replace(
      /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
      "$1'"
    )
  const body = writeCsv(
    columns.map((k) => labels[k]),
    rows.map((row) =>
      columns.map((k) => (k === "amount" ? row[k] : guard(row[k])))
    )
  )
  return new Blob(["\uFEFF", body], { type: "text/csv;charset=utf-8" })
}
