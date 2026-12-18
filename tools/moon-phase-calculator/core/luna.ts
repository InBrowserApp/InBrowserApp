import {
  Body,
  Illumination,
  MoonPhase,
  SearchMoonQuarter,
  NextMoonQuarter,
} from "astronomy-engine"
const phases = [
  "nearNew",
  "waxCrescent",
  "nearFirst",
  "waxGibbous",
  "nearFull",
  "waneGibbous",
  "nearLast",
  "waneCrescent",
] as const
const primary = ["new", "first", "full", "last"] as const

export function localDate(d: Date) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-")
}

export function noon(value: string) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    value < "1900-01-01" ||
    value > "2100-12-31"
  )
    return null
  const date = new Date(value + "T12:00:00")
  return localDate(date) === value && date.getHours() === 12 ? date : null
}

export function adjacent(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  // A skipped civil date can normalize back to the starting day.
  if (localDate(next) === localDate(date))
    next.setDate(next.getDate() + days * 2)
  return localDate(next)
}

export function calculate(date: Date) {
  const angle = MoonPhase(date)
  const fraction = Illumination(Body.Moon, date).phase_fraction
  const events = []
  let event = SearchMoonQuarter(date)
  for (let i = 0; i < 4; i++) {
    if (i) event = NextMoonQuarter(event)
    const instant = new Date(
      Math.round(event.time.date.getTime() / 60000) * 60000
    )
    events.push({ phase: primary[event.quarter]!, instant })
  }
  return {
    phase: phases[Math.round(angle / 45) % 8]!,
    fraction,
    waxing: angle < 180,
    events,
  }
}
