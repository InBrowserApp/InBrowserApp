import {
  formatOffsetLabel,
  getTimeZoneOffsetMs,
} from "@workspace/calendar-date/time-zone"
import type { ZoneOption } from "@workspace/ui/lib/time-zone-options"

export type Preferences = { zones: string[]; hours: boolean }
export const storageKey = "tools:world-clock:preferences"

export function readPreferences(
  options: ZoneOption[],
  local: string
): Preferences {
  const known = new Set(options.map((option) => option.identifier))
  const defaults = {
    zones: ["America/New_York", "Europe/London", "Asia/Tokyo", "UTC"].filter(
      (zone) => zone !== local && known.has(zone)
    ),
    hours: true,
  }
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "null")
    if (!Array.isArray(stored?.zones) || typeof stored.hours !== "boolean")
      return defaults
    const zones: string[] = stored.zones.filter((id: string) => known.has(id))
    return { zones: [...new Set(zones)], hours: stored.hours }
  } catch {
    return defaults
  }
}

export function clock(
  now: Date,
  timeZone: string,
  lang: string,
  hours: boolean
) {
  const offset = getTimeZoneOffsetMs(now.getTime(), timeZone)
  const difference = offset + now.getTimezoneOffset() * 60000
  return {
    date: now.toLocaleDateString(lang, {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    time: now.toLocaleTimeString(lang, {
      timeZone,
      hourCycle: hours ? "h23" : "h12",
      hour: "2-digit",
      minute: "2-digit",
    }),
    offset: formatOffsetLabel(offset),
    difference: difference ? formatOffsetLabel(difference).slice(3) : "",
  }
}
