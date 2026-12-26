import { writeCsv } from "@workspace/record-csv"

export const columns = [
  "date",
  "payee",
  "amount",
  "category",
  "account",
  "memo",
  "reference",
  "cleared",
  "splits",
  "address",
] as const
type Column = (typeof columns)[number]
type Transaction = Record<Column, string>
const maxSize = 8 * 1024 * 1024
const transactionTypes = new Set(["bank", "cash", "ccard", "oth a", "oth l"])
const lists = new Set([
  "cat",
  "class",
  "security",
  "prices",
  "memorized",
  "payee",
  "tag",
])
export type Problem = "invalid" | "investment" | "limit"

export function parseQif(text: string): Transaction[] | Problem {
  const rows: Transaction[] = []
  let section = ""
  let account = ""
  let accountList = false
  let expanded = 0
  let record = new Map<string, string>()
  let address: string[] = []
  let splits: string[] = []
  if (text.includes("\0")) return "invalid"
  for (const [raw] of text.matchAll(/[^\r\n]+/g)) {
    const line = raw.trim()
    if (!line) continue
    if (line.length > 32767) return "limit"
    if (line.startsWith("!")) {
      if (record.size || address.length || splits.length) return "invalid"
      const header = line.toLowerCase()
      // AutoSwitch lists define available accounts, not transaction ownership.
      if (header === "!option:autoswitch" || header === "!clear:autoswitch") {
        accountList = header === "!option:autoswitch"
        account = ""
        section = ""
        continue
      }
      if (header === "!account") {
        account = ""
        section = "account"
        continue
      }
      if (!header.startsWith("!type:")) return "invalid"
      // An account header names the next transaction section only.
      if (section !== "account") account = ""
      section = header.slice(6).trim()
      if (section === "invst") return "investment"
      if (!transactionTypes.has(section) && !lists.has(section))
        return "invalid"
      continue
    }
    if (lists.has(section)) continue
    if (!section) return "invalid"
    if (line === "^") {
      if (section === "account") {
        account = accountList ? "" : (record.get("N") ?? "")
      } else {
        const date = record.get("D")
        const amount = record.get("T") || record.get("U")
        if (!date || !amount) return "invalid"
        // Account names are repeated on every row. Bound the expanded output too.
        expanded += account.length
        if (rows.length >= 50000 || expanded > maxSize) return "limit"
        rows.push({
          date,
          amount,
          account,
          payee: record.get("P") ?? "",
          category: record.get("L") ?? "",
          memo: record.get("M") ?? "",
          reference: record.get("N") ?? "",
          cleared: record.get("C") ?? "",
          address: address.join("\n"),
          splits: splits.join("").trim(),
        })
      }
      record = new Map()
      address = []
      splits = []
      continue
    }
    if (address.length + splits.length >= 32767) return "limit"
    const key = line[0]!
    const value = line.slice(1).trim()
    if (key === "A") address.push(value)
    else if ("SE$%".includes(key)) {
      const separator = key === "S" || !splits.length ? "\n" : " · "
      const part =
        key === "E" ? "(" + value + ")" : key === "%" ? value + "%" : value
      splits.push(separator + part)
    } else {
      if (record.has(key) && "DTUPLMNC".includes(key)) return "invalid"
      record.set(key, value)
    }
  }
  if (!rows.length || record.size || address.length || splits.length)
    return "invalid"
  return rows
}

export async function readQif(file: File) {
  if (file.size > maxSize) return "limit" as const
  const bytes = new Uint8Array(await file.arrayBuffer())
  const encoding =
    bytes[0] === 255 && bytes[1] === 254
      ? "utf-16le"
      : bytes[0] === 254 && bytes[1] === 255
        ? "utf-16be"
        : "utf-8"
  let text: string
  let legacy = false
  try {
    text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  } catch {
    if (encoding !== "utf-8") return "invalid" as const
    text = new TextDecoder("windows-1252").decode(bytes)
    legacy = true
  }
  const rows = parseQif(text)
  return typeof rows === "string" ? rows : { rows, legacy, name: file.name }
}
export function csv(rows: Transaction[], labels: Record<Column, string>) {
  const content = writeCsv(
    columns.map((k) => labels[k]),
    rows.map((row) => columns.map((k) => row[k])),
    /^(?:[=＠＝＋－@\t\r\n]|[+-](?![\d., '’\u00a0\u202f]+$))/
  )
  return new Blob(["\uFEFF", content], { type: "text/csv;charset=utf-8" })
}
