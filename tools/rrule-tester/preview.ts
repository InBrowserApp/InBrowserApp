import { isTimeZoneSupported } from "@workspace/calendar-date/time-zone"
import { RRuleTemporal } from "rrule-temporal"

const limit = 20
const startProperty = /^DTSTART[:;]/i
const searchLimit =
  /^Maximum (?:iterations|candidate evaluations) \(\d+\) exceeded in all\(\)$/
const weekdays = "(?:MO|TU|WE|TH|FR|SA|SU)"
const weekStart = new RegExp(`^${weekdays}$`)
const byDay = new RegExp(`^([+-]?\\d{1,2})?${weekdays}$`)
const ranges: Record<string, [number, number] | undefined> = {
  // Temporal cannot represent a leap second.
  BYSECOND: [0, 59],
  BYMINUTE: [0, 59],
  BYHOUR: [0, 23],
  BYMONTHDAY: [-31, 31],
  BYYEARDAY: [-366, 366],
  BYWEEKNO: [-53, 53],
  BYMONTH: [1, 12],
  BYSETPOS: [-366, 366],
}

type Input = {
  rule: string
  start: string
  zone: string
}

type Occurrence = {
  value: string
  label: string
  offset?: string
}

type Preview =
  | {
      error:
        | "missingStart"
        | "invalidZone"
        | "invalidRule"
        | "gapStart"
        | "previewLimit"
    }
  | { rows: Occurrence[]; ruleZone: string; allDay: boolean }

function ruleLines(rule: string) {
  return rule
    .replace(/\r?\n[ \t]/g, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export function hasEmbeddedStart(rule: string) {
  return ruleLines(rule).some((line) => startProperty.test(line))
}

function validRuleValue(name: string, value: string) {
  if (name === "FREQ" || name === "UNTIL") return true
  if (name === "COUNT" || name === "INTERVAL") {
    const count = Number(value)
    return /^\d+$/.test(value) && Number.isSafeInteger(count) && count > 0
  }
  if (name === "WKST") return weekStart.test(value)
  if (name === "BYDAY") {
    return value.split(",").every((day) => {
      const match = byDay.exec(day)
      if (!match) return false
      const ordinal = Math.abs(Number(match[1] ?? 1))
      return ordinal >= 1 && ordinal <= 53
    })
  }
  const range = ranges[name]
  if (!range) return false
  const [min, max] = range
  const integer = min < 0 ? /^[+-]?\d+$/ : /^\d+$/
  return value.split(",").every((part) => {
    const number = Number(part)
    return (
      integer.test(part) &&
      number >= min &&
      number <= max &&
      (min >= 0 || number !== 0)
    )
  })
}

function validRuleParts(body: string) {
  const seen = new Set<string>()
  return body.split(";").every((part) => {
    const [, name, value] = /^([A-Z]+)=([^=]+)$/.exec(part) ?? []
    if (!name || !value || seen.has(name) || !validRuleValue(name, value))
      return false
    seen.add(name)
    return true
  })
}

export function previewRule(input: Input, lang: string): Preview {
  const zone = input.zone.trim()
  const lines = ruleLines(input.rule)
  const recurrence = lines.find((line) => !startProperty.test(line))
  const embeddedStart = lines.find((line) => startProperty.test(line))
  if (
    !recurrence ||
    lines.length !== (embeddedStart ? 2 : 1) ||
    (recurrence.includes(":") && !/^RRULE:/i.test(recurrence))
  )
    return { error: "invalidRule" }
  if (!embeddedStart && !input.start) return { error: "missingStart" }

  const start =
    embeddedStart ??
    `DTSTART:${input.start.replace(/[-:]/g, "")}${input.start.length === 16 ? "00" : ""}`
  const body = recurrence
    .replace(/^RRULE:/i, "")
    .toUpperCase()
    .split(";")
    .map((part) => part.trim())
    .join(";")
  const startValue = /:(\d{8}(?:T\d{6}Z?)?)$/i.exec(start)?.[1]?.toUpperCase()
  if (!startValue || /T\d{4}60Z?$/.test(startValue) || !validRuleParts(body))
    return { error: "invalidRule" }

  const allDay = startValue.length === 8
  const utcStart = startValue.endsWith("Z")
  if (!allDay && !isTimeZoneSupported(zone)) return { error: "invalidZone" }
  const startType = /;VALUE=([^;:]+)/i.exec(start)?.[1]?.toUpperCase()
  if (
    (startType && startType !== (allDay ? "DATE" : "DATE-TIME")) ||
    ((allDay || utcStart) && /;TZID=/i.test(start))
  )
    return { error: "invalidRule" }

  try {
    const rule = new RRuleTemporal({
      rruleString: `${start.slice(0, -startValue.length)}${startValue}\nRRULE:${body}`,
      tzid: allDay ? "UTC" : utcStart ? undefined : zone,
      strict: true,
    })
    const { dtstart } = rule.options()
    if (
      !allDay &&
      !utcStart &&
      dtstart.toPlainDateTime().toString().replace(/[-:]/g, "") !== startValue
    )
      return { error: "gapStart" }

    const rows = rule
      .all((_, index) => index < limit)
      .map((occurrence) => {
        if (allDay) {
          const day = occurrence.toPlainDate()
          return {
            value: day.toString(),
            label: day.toLocaleString(lang, { dateStyle: "full" }),
          }
        }
        const time = occurrence.withTimeZone(zone)
        return {
          value: time.toString({
            timeZoneName: "never",
            calendarName: "never",
          }),
          label: time.toLocaleString(lang, {
            dateStyle: "medium",
            timeStyle: "medium",
          }),
          offset: time.offset,
        }
      })
    return { rows, ruleZone: dtstart.timeZoneId, allDay }
  } catch (error) {
    return {
      error:
        error instanceof Error && searchLimit.test(error.message)
          ? "previewLimit"
          : "invalidRule",
    }
  }
}
