import {
  Body,
  Observer,
  SearchAltitude,
  Equator,
  Horizon,
} from "astronomy-engine"
import { parseISODateInput } from "@workspace/calendar-date"
import {
  getTimeZoneOffsetMs,
  getZonedParts,
} from "@workspace/calendar-date/time-zone"
import {
  buildZoneOptions,
  type CityNames,
} from "@workspace/ui/lib/time-zone-options"
import { getSupportedTimeZones } from "@workspace/calendar-date/time-zone"
import points from "./points.json"

// IANA tzdb 2026b zone.tab, public domain. ISO 6709 degrees/minutes[/seconds] converted to decimal degrees.
const locations: Record<string, number[]> = points
export function places(names: CityNames) {
  return buildZoneOptions(getSupportedTimeZones(), names).flatMap((option) => {
    const point = locations[option.identifier]
    return point ? [{ ...option, lat: point[0]!, lon: point[1]! }] : []
  })
}
export function today(zone: string, now: Date) {
  const { year, month, day } = getZonedParts(now.getTime(), zone)
  return [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-")
}

export function coordinate(raw: string, max: number) {
  const text = raw
    .trim()
    .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) & 15))
    .replace("−", "-")
    .replace(/[,٫]/, ".")
  if (!/^[+-]?(?:\d{1,3}(?:\.\d{0,8})?|\.\d{1,8})$/.test(text)) return null
  const n = Number(text)
  return Math.abs(n) <= max ? n : null
}

const day = 86400000
export const earliest = "2000-01-01"
export const latest = "2100-12-31"

// Intersect the local calendar date with each constant-offset interval.
// A clock change can repeat midnight, shorten the day or skip it entirely.
export function spans(value: string, zone: string) {
  const date = parseISODateInput(value)
  if (!date || value < earliest || value > latest) return []
  const base = date.getTime()
  const offset = (t: number) => getTimeZoneOffsetMs(t, zone)
  const before = offset(base - day),
    after = offset(base + 2 * day)
  if (before === after)
    return [{ start: base - before, end: base + day - before }]
  let lo = base - day,
    hi = base + 2 * day
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2)
    if (offset(mid) === before) lo = mid
    else hi = mid
  }
  return [
    { start: base - before, end: Math.min(hi, base + day - before) },
    { start: Math.max(hi, base - after), end: base + day - after },
  ].filter((s) => s.end > s.start)
}

const horizon = -50 / 60
function crossings(
  observer: Observer,
  start: number,
  end: number,
  direction: number,
  altitude: number
) {
  const times: number[] = []
  let from = start - 1000
  while (from < end) {
    const event = SearchAltitude(
      Body.Sun,
      observer,
      direction,
      new Date(from),
      (end - from) / day,
      altitude
    )
    if (!event) break
    const ms = event.date.getTime()
    if (ms >= start && ms < end) times.push(ms)
    from = ms + 1000
  }
  return times
}

export function calculate(
  periods: ReturnType<typeof spans>,
  lat: number,
  lon: number
) {
  const observer = new Observer(lat, lon, 0)
  const times = {
    rise: [] as number[],
    set: [] as number[],
    dawn: [] as number[],
    dusk: [] as number[],
  }
  let daylight = 0
  for (const { start, end } of periods) {
    const rise = crossings(observer, start, end, 1, horizon)
    const set = crossings(observer, start, end, -1, horizon)
    times.rise.push(...rise)
    times.set.push(...set)
    times.dawn.push(...crossings(observer, start, end, 1, -6))
    times.dusk.push(...crossings(observer, start, end, -1, -6))
    const boundaries = [start, ...[...rise, ...set].sort((a, b) => a - b), end]
    for (let i = 1; i < boundaries.length; i++) {
      const a = boundaries[i - 1]!,
        b = boundaries[i]!
      const mid = new Date((a + b) / 2)
      const { ra, dec } = Equator(Body.Sun, mid, observer, true, true)
      if (Horizon(mid, observer, ra, dec).altitude > horizon) daylight += b - a
    }
  }
  return {
    times,
    minutes: Math.round(daylight / 60000),
    polar:
      times.rise.length || times.set.length
        ? null
        : daylight
          ? "allDay"
          : "allNight",
  } as const
}
