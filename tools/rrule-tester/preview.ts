import { isTimeZoneSupported } from "@workspace/calendar-date/time-zone"
import { RRuleTemporal } from "rrule-temporal"

const limit = 20
const startProperty = /^DTSTART[:;]/i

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
  | { error: "missingStart" | "invalidZone" | "invalidRule" }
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

export function previewRule(input: Input, lang: string): Preview {
  const zone = input.zone.trim()
  if (!isTimeZoneSupported(zone)) return { error: "invalidZone" }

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
  const body = recurrence.replace(/^RRULE:/i, "").toUpperCase()

  try {
    const rule = new RRuleTemporal({
      rruleString: `${start}\nRRULE:${body}`,
      tzid: /Z$/i.test(start) ? undefined : zone,
      strict: true,
    })
    const options = rule.options()
    const allDay = options.allDay === true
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
    return { rows, ruleZone: options.dtstart.timeZoneId, allDay }
  } catch {
    return { error: "invalidRule" }
  }
}
