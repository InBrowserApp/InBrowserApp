import { getZonedParts } from "@workspace/calendar-date/time-zone"

export type Hours = { zone: string; start: number; end: number }

const minute = 60_000
const day = 24 * 60 * minute
const quarterHour = 15 * minute

export function readClock(value: string) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value)
  return match ? Number(match[1]) * 60 + Number(match[2]) : null
}

export function dateInZone(timestamp: number, timeZone: string) {
  const { year, month, day } = getZonedParts(timestamp, timeZone)
  return [
    String(year).padStart(4, "0"),
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-")
}

function withinHours(hours: Hours, local: number) {
  if (hours.start < hours.end) return local >= hours.start && local < hours.end
  return local >= hours.start || local < hours.end
}

export function findMeetingStarts(
  date: Date,
  duration: number,
  [anchor, ...others]: readonly [Hours, ...Hours[]]
) {
  const midnight = date.getTime()
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() + 1
  const dateOfMonth = date.getUTCDate()
  const byZone = new Map<string, Hours[]>()
  for (const hours of [anchor, ...others]) {
    const group = byZone.get(hours.zone)
    if (group) group.push(hours)
    else byZone.set(hours.zone, [hours])
  }
  const anchorHours = byZone.get(anchor.zone)!
  byZone.delete(anchor.zone)
  const availability = Array.from(byZone, ([timeZone, hours]) => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    return (instant: number) => {
      const time = clock.format(instant)
      const local = Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
      return hours.every((entry) => withinHours(entry, local))
    }
  })
  let available = 0
  const starts: number[] = []
  // Scan instants, so skipped or repeated local hours cannot invent availability.
  // The extra day on either side covers the UTC offsets for the first location.
  for (
    let instant = midnight + 2 * day + duration * minute - minute;
    instant >= midnight - day;
    instant -= minute
  ) {
    const local = getZonedParts(instant, anchor.zone)
    const localMinute = local.hour * 60 + local.minute
    const fits =
      anchorHours.every((hours) => withinHours(hours, localMinute)) &&
      availability.every((isAvailable) => isAvailable(instant))
    available = fits ? available + 1 : 0
    if (
      available >= duration &&
      local.year === year &&
      local.month === month &&
      local.day === dateOfMonth
    ) {
      starts.push(instant)
    }
  }

  // Offer quarter-hour starts and the first/last possible minute of each range.
  return starts.reverse().filter((instant, index) => {
    return (
      instant % quarterHour === 0 ||
      starts[index - 1] !== instant - minute ||
      starts[index + 1] !== instant + minute
    )
  })
}

export function meetingEnd(start: number, duration: number) {
  return start + duration * minute
}
