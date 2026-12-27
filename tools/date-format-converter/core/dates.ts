import { parseISODateInput } from "@workspace/calendar-date"

export const orders = ["auto", "dmy", "mdy", "ymd"] as const
export const formats = [
  "YYYY-MM-DD",
  "DD/MM/YYYY",
  "MM/DD/YYYY",
  "DD.MM.YYYY",
  "DD-MM-YYYY",
  "MM-DD-YYYY",
  "YYYY/MM/DD",
  "YYYYMMDD",
  "DDMMYYYY",
  "MMDDYYYY",
  "long",
] as const
export type Order = (typeof orders)[number]
export type Format = (typeof formats)[number]

export function exceedsLimit(text: string) {
  if (text.length > 200000) return true
  const lines = text.split(/\r\n?|\n/)
  return lines.length > 10000 + (lines.at(-1) === "" ? 1 : 0)
}

function parse(
  row: string,
  order: Order
): Date | "invalid" | "ambiguous" | "compact" {
  const text = row
    .replace(/[０-９／．－]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (c) =>
      String(
        c.charCodeAt(0) -
          (c <= "٩" ? 0x660 : c <= "۹" ? 0x6f0 : c <= "९" ? 0x966 : 0xe50)
      )
    )
  let a: string, b: string, c: string
  if (/^\d{8}$/.test(text)) {
    if (order === "auto") return "compact"
    const cut = order === "ymd" ? 4 : 2
    a = text.slice(0, cut)
    b = text.slice(cut, cut + 2)
    c = text.slice(cut + 2)
  } else {
    const match = /^(\d{1,4})([./-])(\d{1,2})\2(\d{1,4})$/.exec(text)
    if (!match) return "invalid"
    a = match[1]!
    b = match[3]!
    c = match[4]!
  }
  function date(year: string, month: string, day: string) {
    return parseISODateInput(
      year + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0")
    )
  }
  if (order === "ymd" || (order === "auto" && a.length === 4))
    return date(a, b, c) ?? "invalid"
  if (order === "dmy") return date(c, b, a) ?? "invalid"
  if (order === "mdy") return date(c, a, b) ?? "invalid"
  const first = date(c, b, a),
    second = date(c, a, b)
  if (first && second && +first !== +second) return "ambiguous"
  return first ?? second ?? "invalid"
}

export function convert(
  text: string,
  order: Order,
  format: Format,
  lang: string
) {
  if (exceedsLimit(text)) return { error: "limit" as const }
  const long =
    format === "long"
      ? new Intl.DateTimeFormat(lang, {
          calendar: "gregory",
          timeZone: "UTC",
          dateStyle: "long",
        })
      : null
  const output: string[] = []
  let count = 0
  for (const line of text.split(/\r\n?|\n/)) {
    const row = line.trim()
    if (!row) {
      output.push("")
      continue
    }
    const date = parse(row, order)
    if (typeof date === "string")
      return { error: date, line: output.length + 1 }
    count++
    const iso = date.toISOString()
    output.push(
      long
        ? long.format(date)
        : format
            .replace("YYYY", iso.slice(0, 4))
            .replace("MM", iso.slice(5, 7))
            .replace("DD", iso.slice(8, 10))
    )
  }
  return { count, output: count ? output.join("\n") : "" }
}
