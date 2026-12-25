import { parseDecimalText } from "@workspace/localized-number"

export type System = 1900 | 1904
const day = 86_400_000
const base = { 1900: Date.UTC(1899, 11, 31), 1904: Date.UTC(1904, 0, 1) }
const last = Date.UTC(10000, 0, 1)
const datePattern = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d\d:\d\d)(:\d\d)?)?$/

function convertValue(
  text: string,
  system: System,
  lang: string,
  format: Intl.NumberFormat
) {
  const match = datePattern.exec(text)
  if (match) {
    const iso = match[1] + "T" + (match[2] ?? "00:00") + (match[3] ?? ":00")
    // UTC provides calendar arithmetic without a local offset or daylight-saving transitions.
    const ms = Date.parse(iso + "Z")
    if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 19) !== iso)
      return { error: "invalid" } as const
    if (ms < Date.UTC(system, 0, 1)) return { error: "range" } as const
    const days = (ms - base[system]) / day
    return {
      value: format.format(system === 1900 && days >= 60 ? days + 1 : days),
    }
  }
  // Spreadsheet exports often use a decimal point even in comma locales.
  const serialPattern = /^-?\d+(?:\.\d+)?$/
  let numeric = text
  if (!serialPattern.test(text)) {
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || !serialPattern.test(parsed.value))
      return { error: "invalid" } as const
    numeric = parsed.value
  }
  const serial = Number(numeric)
  if (serial < (system === 1900 ? 1 : 0)) return { error: "range" } as const
  const seconds = Math.round(serial * 86400)
  // Excel's fictitious leap day occupies the full interval [60, 61).
  if (system === 1900 && Math.floor(serial) === 60)
    return { error: "leap" } as const
  const ms =
    base[system] + seconds * 1000 - (system === 1900 && serial >= 61 ? day : 0)
  if (ms >= last) return { error: "range" } as const
  const iso = new Date(ms).toISOString()
  return {
    value: iso.slice(0, 10) + (seconds % 86400 ? " " + iso.slice(11, 19) : ""),
  }
}

export function convert(source: string, system: System, lang: string) {
  if (source.length > 250000) return { error: "large" } as const
  const rows = source.split(/\r\n?|\n/, 10002)
  if (
    rows.length >
    10000 + (source.endsWith("\n") || source.endsWith("\r") ? 1 : 0)
  )
    return { error: "large" } as const
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    numberingSystem: "latn",
    maximumFractionDigits: 10,
  })
  let count = 0
  for (const [index, row] of rows.entries()) {
    const text = row.trim()
    if (!text) {
      rows[index] = ""
      continue
    }
    const result = convertValue(text, system, lang, format)
    if (result.error) return { error: result.error, line: index + 1 }
    rows[index] = result.value
    count++
  }
  return { text: count ? rows.join("\n") : "", count }
}
