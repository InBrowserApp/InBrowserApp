import { parseNumber } from "@workspace/localized-number"

export type Shift = {
  start: string
  end: string
  breakMinutes: string
}

type ShiftResult =
  | { status: "empty" | "missingTime" | "invalidBreak" | "breakTooLong" }
  | {
      status: "complete"
      minutes: number
      nextDay: boolean
      breakMinutes: number
    }

function clockMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

// Native time inputs supply HH:mm values or an empty string.
export function calculateShift(shift: Shift, lang: string): ShiftResult {
  if (!shift.start && !shift.end && !shift.breakMinutes) {
    return { status: "empty" }
  }

  if (!shift.start || !shift.end) {
    return { status: "missingTime" }
  }

  const elapsed = clockMinutes(shift.end) - clockMinutes(shift.start)
  const nextDay = elapsed < 0
  const duration = elapsed + (nextDay ? 24 * 60 : 0)
  const parsed = parseNumber(shift.breakMinutes, lang)
  const breakMinutes =
    parsed.kind === "empty" ? 0 : parsed.kind === "valid" ? parsed.value : NaN
  if (!Number.isInteger(breakMinutes) || breakMinutes < 0) {
    return { status: "invalidBreak" }
  }
  if (breakMinutes > duration) {
    return { status: "breakTooLong" }
  }

  return {
    status: "complete",
    minutes: duration - breakMinutes,
    nextDay,
    breakMinutes,
  }
}

export function getDurationParts(minutes: number) {
  return { hours: Math.floor(minutes / 60), minutes: minutes % 60 }
}
