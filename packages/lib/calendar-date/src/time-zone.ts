type DateTimeParts = Readonly<{
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
  millisecond: number
}>

const FALLBACK_TIME_ZONES = [
  "UTC",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "America/Anchorage",
  "America/Argentina/Buenos_Aires",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Mexico_City",
  "America/New_York",
  "America/Phoenix",
  "America/Sao_Paulo",
  "Asia/Bangkok",
  "Asia/Dubai",
  "Asia/Hong_Kong",
  "Asia/Kolkata",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Adelaide",
  "Australia/Sydney",
  "Europe/Amsterdam",
  "Europe/Berlin",
  "Europe/London",
  "Europe/Madrid",
  "Europe/Moscow",
  "Europe/Paris",
  "Europe/Stockholm",
  "Pacific/Auckland",
] as const

const PREFERRED_TIME_ZONES = ["UTC", "Etc/UTC", "GMT", "Etc/GMT"] as const

const dateTimeFormatterCache = new Map<string, Intl.DateTimeFormat>()

function getDateTimeFormatter(timeZone: string) {
  const cached = dateTimeFormatterCache.get(timeZone)

  if (cached) {
    return cached
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })

  dateTimeFormatterCache.set(timeZone, formatter)

  return formatter
}

function readSupportedTimeZones() {
  const supportedValuesOf =
    typeof Intl !== "undefined" && "supportedValuesOf" in Intl
      ? Intl.supportedValuesOf
      : undefined

  if (!supportedValuesOf) {
    return [...FALLBACK_TIME_ZONES]
  }

  try {
    return [...supportedValuesOf("timeZone")]
  } catch {
    return [...FALLBACK_TIME_ZONES]
  }
}

function isTimeZoneSupported(timeZone: string) {
  try {
    getDateTimeFormatter(timeZone)
    return true
  } catch {
    return false
  }
}

function getSupportedTimeZones() {
  const timeZones = new Set(readSupportedTimeZones())

  for (const timeZone of PREFERRED_TIME_ZONES) {
    if (!timeZones.has(timeZone) && isTimeZoneSupported(timeZone)) {
      timeZones.add(timeZone)
    }
  }

  const preferredAvailable = PREFERRED_TIME_ZONES.filter((timeZone) =>
    timeZones.has(timeZone)
  )
  const preferredSet = new Set<string>(preferredAvailable)
  const rest = [...timeZones]
    .filter((timeZone) => !preferredSet.has(timeZone))
    .sort()

  return [...preferredAvailable, ...rest]
}

function getZonedParts(timestamp: number, timeZone: string): DateTimeParts {
  const date = new Date(timestamp)
  const parts = getDateTimeFormatter(timeZone).formatToParts(date)
  const values = new Map<string, string>()

  for (const part of parts) {
    if (part.type !== "literal") {
      values.set(part.type, part.value)
    }
  }

  return {
    year: Number(values.get("year")),
    month: Number(values.get("month")),
    day: Number(values.get("day")),
    hour: Number(values.get("hour")),
    minute: Number(values.get("minute")),
    second: Number(values.get("second")),
    millisecond: date.getUTCMilliseconds(),
  }
}

function getTimeZoneOffsetMs(timestamp: number, timeZone: string) {
  const parts = getZonedParts(timestamp, timeZone)
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    parts.millisecond
  )

  return asUtc - timestamp
}

function formatOffsetLabel(offsetMs: number) {
  const totalMinutes = Math.round(offsetMs / 60_000)
  const sign = totalMinutes >= 0 ? "+" : "-"
  const absoluteMinutes = Math.abs(totalMinutes)
  const hours = Math.floor(absoluteMinutes / 60)
  const minutes = absoluteMinutes % 60

  return `UTC${sign}${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}

export {
  getSupportedTimeZones,
  getTimeZoneOffsetMs,
  getZonedParts,
  formatOffsetLabel,
  isTimeZoneSupported,
}
export type { DateTimeParts }
