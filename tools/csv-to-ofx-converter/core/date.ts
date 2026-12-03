import type { Cell, DateOrder } from "./data"

const yearFirst = /^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})(?:日|[T ].*)?$/
const shortDate = /^(\d{1,2})[./-](\d{1,2})[./-](\d{2}|\d{4})(?:[T ].*)?$/
const compactDate = /^(\d{4})(\d{2})(\d{2})$/
const excelEpoch = Date.UTC(1899, 11, 31)
const excel1904Epoch = Date.UTC(1904, 0, 1)
const dayMs = 86_400_000

function calendarDate(year: number, month: number, day: number) {
  // Construct from an ISO string because Date.UTC treats 00–99 as 1900–1999.
  const iso = [
    String(year).padStart(4, "0"),
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-")
  const date = new Date(iso + "T00:00:00Z")
  return year >= 1000 &&
    year <= 9999 &&
    !Number.isNaN(+date) &&
    date.toISOString().startsWith(iso)
    ? iso
    : null
}

export function detectDateOrder(cells: Cell[], lang: string): DateOrder {
  let day = false
  let month = false
  for (const cell of cells) {
    if (typeof cell !== "string") continue
    const match = shortDate.exec(cell.trim())
    if (!match) continue
    if (Number(match[1]) > 12 && Number(match[2]) <= 12) day = true
    if (Number(match[2]) > 12 && Number(match[1]) <= 12) month = true
  }
  if (day !== month) return day ? "day" : "month"
  const parts = new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "numeric",
  }).formatToParts(new Date(2026, 1, 21))
  return parts.find((part) => part.type === "day" || part.type === "month")
    ?.type === "month"
    ? "month"
    : "day"
}

export function parseDate(cell: Cell, order: DateOrder, date1904 = false) {
  const value = String(cell ?? "").trim()
  const direct = yearFirst.exec(value) ?? compactDate.exec(value)
  if (direct)
    return calendarDate(Number(direct[1]), Number(direct[2]), Number(direct[3]))
  if (typeof cell === "number") {
    const days = Math.floor(cell)
    if (
      !Number.isFinite(days) ||
      days < (date1904 ? 0 : 1) ||
      days > 2_958_465 ||
      (!date1904 && days === 60)
    )
      return null
    const offset = date1904 || days < 60 ? days : days - 1
    const iso = new Date(
      (date1904 ? excel1904Epoch : excelEpoch) + offset * dayMs
    ).toISOString()
    return iso.startsWith("+") ? null : iso.slice(0, 10)
  }
  const short = shortDate.exec(value)
  if (!short) return null
  const a = Number(short[1])
  const b = Number(short[2])
  const y = Number(short[3])
  const year = short[3]!.length === 4 ? y : y + (y < 70 ? 2000 : 1900)
  return order === "day" ? calendarDate(year, b, a) : calendarDate(year, a, b)
}
