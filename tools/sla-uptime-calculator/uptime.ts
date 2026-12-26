import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = { target: string; days: string; minutes: string }

function number(text: string, lang: string, pattern: RegExp) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid" && pattern.test(parsed.value)
    ? Number(parsed.value)
    : NaN
}

const minute = 60_000_000

export function calculate(input: Inputs, lang: string) {
  const target = number(
    input.target
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/^[%٪％]|[%٪％]$/, ""),
    lang,
    /^\d+(?:\.\d{0,6})?$/
  )
  const days = number(input.days, lang, /^\d+$/)
  const minutes = number(input.minutes, lang, /^\d+(?:\.\d{0,3})?$/)
  const validDays = days >= 1 && days <= 366
  const validTarget = target <= 100
  const errors = {
    target: input.target.trim() && !validTarget ? "targetError" : null,
    days: input.days.trim() && !validDays ? "daysError" : null,
    minutes: !input.minutes.trim()
      ? null
      : !Number.isFinite(minutes)
        ? "minutesError"
        : validDays && minutes > days * 1440
          ? "tooLong"
          : null,
  } as const
  if (!validDays || !validTarget) return { errors }

  // One millionth of a percentage point is 864 microseconds per day.
  // Work in whole microseconds so equality at the SLA boundary is exact.
  const daily = (100_000_000 - Math.round(target * 1_000_000)) * 864
  const allowed = daily * days
  const period = days * 1440 * minute
  const used = Math.round(minutes * minute)
  const actual =
    !errors.minutes && Number.isFinite(minutes)
      ? { used, balance: allowed - used, uptime: (period - used) / period }
      : undefined
  return { errors, result: { target, days, daily, allowed, actual } }
}

export function duration(micros: number, lang: string) {
  const parts: string[] = []
  function add(value: number, unit: string) {
    parts.push(
      value.toLocaleString(lang, {
        style: "unit",
        unit,
        maximumFractionDigits: 6,
      })
    )
  }
  const hours = Math.floor(micros / (60 * minute))
  const minutes = Math.floor(micros / minute) % 60
  const seconds = (micros % minute) / 1_000_000
  if (hours) add(hours, "hour")
  if (minutes) add(minutes, "minute")
  if (seconds || !parts.length) add(seconds, "second")
  return parts.join(" ")
}
