import { parseDecimalText } from "@workspace/localized-number"

export type System = 1900 | 1904
const maxRows = 10_000
const day = 86_400_000
const base = { 1900: Date.UTC(1899, 11, 31), 1904: Date.UTC(1904, 0, 1) }
const last = Date.UTC(10000, 0, 1)
const datePattern = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d\d:\d\d)(:\d\d)?)?$/

const serialPattern = /^-?\d+(?:\.\d+)?$/

// Multiply the decimal fraction by 86,400 from right to left. Keeping the
// tenths digit is enough to round exact half seconds without floating-point drift.
function secondsOfDay(fraction: string) {
  let tenths = 0
  for (let i = fraction.length - 1; i >= 0; i--) {
    tenths = Number(fraction[i]) * 86_400 + Math.floor(tenths / 10)
  }
  return Math.round(tenths / 10)
}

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
  let numeric = text
  if (!serialPattern.test(text)) {
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || !serialPattern.test(parsed.value))
      return { error: "invalid" } as const
    numeric = parsed.value
  }
  const [whole, fraction = ""] = numeric.split(".")
  const serial = Number(whole)
  if (numeric.startsWith("-") || serial < (system === 1900 ? 1 : 0))
    return { error: "range" } as const
  // Excel's fictitious leap day occupies the full interval [60, 61).
  if (system === 1900 && serial === 60) return { error: "leap" } as const
  const days = system === 1900 && serial >= 61 ? serial - 1 : serial
  const seconds = secondsOfDay(fraction)
  const ms = base[system] + days * day + seconds * 1000
  if (ms >= last) return { error: "range" } as const
  const iso = new Date(ms).toISOString()
  return {
    value: iso.slice(0, 10) + (seconds % 86400 ? " " + iso.slice(11, 19) : ""),
  }
}

export function convert(source: string, system: System, lang: string) {
  if (source.length > 250000) return { error: "large" } as const
  const rows = source.split(/\r\n?|\n/, maxRows + 2)
  if (rows.length - Number(rows.at(-1) === "") > maxRows)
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
