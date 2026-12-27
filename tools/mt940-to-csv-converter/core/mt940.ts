import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

type Entry = {
  account: string
  currency: string
  date: string
  posted: string
  mark: string
  amount: string
  code: string
  reference: string
  details: string
}

export type Result =
  | { error: "large" | "invalid" | "empty" | "error" }
  | { total: number; legacy: boolean; preview: string[][]; file: Blob }

function validDate(text: string) {
  const month = Number(text.slice(-4, -2))
  const day = Number(text.slice(-2))
  const year = 2000 + Number(text.slice(0, -4))
  return (
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= new Date(Date.UTC(year, month, 0)).getUTCDate()
  )
}

const balance = /^[CD](\d{6})([A-Z]{3})\d{1,15}(?:,\d{0,14})?$/
const booking =
  /^(\d{6})(\d{4}| {4})?(R?[CD])[A-Z]?(\d{1,15})(?:,(\d{0,14}))?([NFS][A-Z0-9]{3})(.*)$/s

function parse(text: string) {
  const rows: Entry[] = []
  let account = ""
  let currency = ""
  let current: Entry | undefined
  let target: "reference" | "details" = "reference"
  let started = false
  for (const [line] of text.matchAll(/[^\r\n]+/g)) {
    const field = /^:(\d{2}[A-Z]?):(.*)$/s.exec(line.trim())
    const tag = field?.[1]
    const value = field?.[2]?.trim() ?? ""
    if (tag !== "61" && line.trimStart().startsWith(":61")) return "invalid"
    if (tag === "20") {
      if (started) return "invalid"
      started = true
    } else if (tag === "25") {
      if (account || !value || value.length > 64) return "invalid"
      started = true
      account = value
    } else if (
      tag === "60F" ||
      tag === "60M" ||
      tag === "62F" ||
      tag === "62M"
    ) {
      const match = balance.exec(value)
      if (!account || !match || !validDate(match[1]!)) return "invalid"
      if (tag.startsWith("60")) {
        if (currency) return "invalid"
        currency = match[2]!
      } else {
        if (currency !== match[2]) return "invalid"
        started = false
        account = currency = ""
        current = undefined
      }
    } else if (tag === "61") {
      if (rows.length >= 50000) return "large"
      const match = booking.exec(value)
      if (!currency || !match) return "invalid"
      const [, date, entry, mark, whole, fraction, code, reference] = match
      const posted = entry?.trim() ?? ""
      if (!validDate(date!) || (posted && !validDate(posted))) return "invalid"
      const sign = mark === "D" || mark === "RC" ? "-" : ""
      const amount =
        sign +
        whole!.replace(/^0+(?=\d)/, "") +
        (fraction ? "." + fraction : "")
      current = {
        account,
        currency,
        date: date!,
        posted,
        mark: mark!,
        amount,
        code: code!,
        reference: reference!,
        details: "",
      }
      rows.push(current)
      target = "reference"
    } else if (current) {
      if (tag === "86") target = "details"
      const part = tag === "86" ? value : line.trim()
      if (part) current[target] += (current[target] ? " " : "") + part
    }
  }
  if (started) return "invalid"
  return rows.length ? rows : "empty"
}

export async function convert(file: File): Promise<Result> {
  if (file.size > 8 * 1024 * 1024) return { error: "large" }
  const bytes = await file.arrayBuffer()
  let text: string
  let legacy = false
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    text = new TextDecoder("windows-1252").decode(bytes)
    legacy = true
  }
  const rows = parse(text)
  if (typeof rows === "string") return { error: rows }
  const csv = writeCsv(
    [
      "Account",
      "Value date (YYMMDD)",
      "Entry date (MMDD)",
      "Amount",
      "Currency",
      "Debit/Credit",
      "Code",
      "Reference",
      "Details",
    ],
    rows.map((r) =>
      [
        r.account,
        r.date,
        r.posted,
        r.amount,
        r.currency,
        r.mark,
        r.code,
        r.reference,
        r.details,
      ].map(guardCsvDelimiters)
    ),
    /^(?!-\d+(?:\.\d+)?$)[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
  return {
    total: rows.length,
    legacy,
    preview: rows
      .slice(0, 10)
      .map((r) => [
        r.date,
        r.account,
        (r.details || r.reference).slice(0, 512),
        r.amount + " " + r.currency,
      ]),
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
