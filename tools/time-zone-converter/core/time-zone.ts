import {
  formatOffsetLabel,
  getSupportedTimeZones,
  getTimeZoneOffsetMs,
  getZonedParts,
  isTimeZoneSupported,
  type DateTimeParts,
} from "@workspace/calendar-date/time-zone"

type TimeZoneOption = Readonly<{
  label: string
  value: string
}>

function parseDateTimeInput(value: string): DateTimeParts | null {
  const trimmed = value.trim()

  if (!trimmed) {
    return null
  }

  const match = trimmed.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,3}))?)?)?$/
  )

  if (!match) {
    return null
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4] ?? 0)
  const minute = Number(match[5] ?? 0)
  const second = Number(match[6] ?? 0)
  const millisecond = match[7] ? Number(match[7].padEnd(3, "0")) : 0

  const date = new Date(
    Date.UTC(year, month - 1, day, hour, minute, second, millisecond)
  )

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day ||
    date.getUTCHours() !== hour ||
    date.getUTCMinutes() !== minute ||
    date.getUTCSeconds() !== second ||
    date.getUTCMilliseconds() !== millisecond
  ) {
    return null
  }

  return { year, month, day, hour, minute, second, millisecond }
}

function formatDateTimeParts(parts: DateTimeParts) {
  return `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")} ${String(parts.hour).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}:${String(parts.second).padStart(2, "0")}.${String(parts.millisecond).padStart(3, "0")}`
}

function formatInTimeZone(timestamp: number, timeZone: string) {
  return formatDateTimeParts(getZonedParts(timestamp, timeZone))
}

function toUtcTimestamp(parts: DateTimeParts, timeZone: string): number | null {
  const guess = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    parts.millisecond
  )
  const offset = getTimeZoneOffsetMs(guess, timeZone)
  let utc = guess - offset
  const nextOffset = getTimeZoneOffsetMs(utc, timeZone)

  if (nextOffset !== offset) {
    utc = guess - nextOffset
  }

  return formatInTimeZone(utc, timeZone) === formatDateTimeParts(parts)
    ? utc
    : null
}

function buildTimeZoneOptions(referenceTimestamp: number): TimeZoneOption[] {
  return getSupportedTimeZones().map((timeZone) => ({
    label: `${timeZone} (${formatOffsetLabel(getTimeZoneOffsetMs(referenceTimestamp, timeZone))})`,
    value: timeZone,
  }))
}

export {
  buildTimeZoneOptions,
  formatDateTimeParts,
  formatInTimeZone,
  formatOffsetLabel,
  getSupportedTimeZones,
  getTimeZoneOffsetMs,
  isTimeZoneSupported,
  parseDateTimeInput,
  toUtcTimestamp,
}
export type { TimeZoneOption }
