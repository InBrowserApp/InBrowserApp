type DateOrder = "dayFirst" | "monthFirst"
type Dates = Record<DateOrder, string | null>

type Message = {
  id: number
  dates: Dates
  time: string
  sender: string | null
  text: string
}

type Transcript = {
  messages: Message[]
  dateOrder: DateOrder
  ambiguous: boolean
}

const directionalMarks =
  /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu
const leadingMarks = /^[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]+/u
const digits = /[٠-٩۰-۹०-९๐-๙]/gu
const zeroDigits = [0x660, 0x6f0, 0x966, 0xe50]
const eveningPeriods = new Set(["pm", "下午", "오후", "午後", "م", "אחה״צ"])
const periodPattern =
  /^(a\.?\s*m\.?|p\.?\s*m\.?|上午|下午|오전|오후|午前|午後|ص|م|לפנה["״]צ|אחה["״]צ)$/iu
// Bound the AM/PM fields so whitespace in malformed timestamps cannot cause excessive backtracking.
const dateAndTime =
  /^(\d{1,4})\s*[./年년-]\s*(\d{1,2})\s*[./月월-]\s*(\d{1,4})[.日일]?[\s,،]+(?:(?:klo|kl\.|à)\s+)?(\D{0,16})(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?(\D{0,16})$/u

function dateKey(year: number, month: number, day: number) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const gregorianYear = year >= 2500 && year <= 2599 ? year - 543 : year
  const date = new Date(Date.UTC(gregorianYear, month - 1, day))
  return date.getUTCMonth() === month - 1
    ? date.toISOString().slice(0, 10)
    : null
}

function readDates(first: string, second: string, third: string): Dates {
  if (first.length === 4) {
    const date = dateKey(+first, +second, +third)
    return { dayFirst: date, monthFirst: date }
  }
  const year = third.length === 2 ? +third + 2000 : +third
  return {
    dayFirst: dateKey(year, +second, +first),
    monthFirst: dateKey(year, +first, +second),
  }
}

function readTimestamp(raw: string) {
  const normalized = raw
    .replace(directionalMarks, "")
    .normalize("NFKC")
    .replace(digits, (digit) => {
      const code = digit.codePointAt(0)!
      return String(
        code - zeroDigits.find((zero) => code >= zero && code < zero + 10)!
      )
    })
  const match = dateAndTime.exec(normalized)
  if (!match) return null

  const [, first, second, third, prefix, hourString, minute, seconds, suffix] =
    match
  const dates = readDates(first!, second!, third!)
  if (!dates.dayFirst && !dates.monthFirst) return null

  let hour = Number(hourString)
  if (hour > 23 || Number(minute) > 59 || Number(seconds) > 59) return null
  const before = prefix!.trim()
  const after = suffix!.trim()
  const period = before || after
  if (period) {
    if (
      (before && after) ||
      !periodPattern.test(period) ||
      hour < 1 ||
      hour > 12
    ) {
      return null
    }
    const key = period.toLowerCase().replace(/[.\s]/gu, "").replaceAll('"', "״")
    hour = (hour % 12) + (eveningPeriods.has(key) ? 12 : 0)
  }
  return {
    dates,
    time: [String(hour).padStart(2, "0"), minute, seconds]
      .filter(Boolean)
      .join(":"),
  }
}

function readLine(raw: string, id: number): Message | null {
  const line = raw.replace(leadingMarks, "")
  const header =
    /^\s*\[([^\]]+)\]\s?(.*)$/su.exec(line) ??
    /^(.+?)(?:\s[-–]|:)\s(.*)$/su.exec(line)
  if (!header) return null
  const timestamp = readTimestamp(header[1]!.trimEnd())
  if (!timestamp) return null
  const content = header[2]!.replace(leadingMarks, "")
  const sender = /^([^:]+):(?: |$)/u.exec(content)
  return {
    id,
    ...timestamp,
    sender: sender ? sender[1]!.trim() : null,
    text: sender ? content.slice(sender[0].length) : content,
  }
}

function readTranscript(text: string, preferredOrder: DateOrder): Transcript {
  const messages: Message[] = []
  let previous: Message | null = null
  let canBeDayFirst = true
  let canBeMonthFirst = true
  let datesDiffer = false

  const lines = text.replace(/(?:\r\n|\r|\n)$/u, "").split(/\r\n?|\n/u)
  for (const [id, line] of lines.entries()) {
    const message = readLine(line, id)
    if (!message) {
      if (previous) previous.text += "\n" + line
      continue
    }
    const { dayFirst, monthFirst } = message.dates
    canBeDayFirst &&= dayFirst !== null
    canBeMonthFirst &&= monthFirst !== null
    datesDiffer ||= dayFirst !== monthFirst
    messages.push(message)
    previous = message
  }

  return {
    messages,
    dateOrder:
      canBeDayFirst === canBeMonthFirst
        ? preferredOrder
        : canBeDayFirst
          ? "dayFirst"
          : "monthFirst",
    ambiguous: canBeDayFirst && canBeMonthFirst && datesDiffer,
  }
}

function preferredDateOrder(locale: string): DateOrder {
  const first = new Intl.DateTimeFormat(locale)
    .formatToParts(new Date())
    .find(({ type }) => type === "month" || type === "day")
  return first?.type === "month" ? "monthFirst" : "dayFirst"
}

function dateOf(message: Message, order: DateOrder) {
  return (message.dates[order] ??
    message.dates.dayFirst ??
    message.dates.monthFirst)!
}

export { dateOf, preferredDateOrder, readTranscript }
export type { DateOrder, Message, Transcript }
