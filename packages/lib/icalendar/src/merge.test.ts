import { expect, test } from "vitest"
import { readCalendar } from "./index"
import { mergeCalendars, readMergeCalendar } from "./merge"

function calendar(...components: string[]) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Calendar fixture//EN",
    ...components,
    "END:VCALENDAR",
    "",
  ].join("\r\n")
}

function event(...lines: string[]) {
  return ["BEGIN:VEVENT", ...lines, "END:VEVENT"].join("\r\n")
}

function zone(offset: string) {
  return [
    "BEGIN:VTIMEZONE",
    "TZID:Office/Local",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:" + offset,
    "TZOFFSETTO:" + offset,
    "END:STANDARD",
    "END:VTIMEZONE",
  ].join("\r\n")
}

test("takes the latest revision, preserves a moved occurrence and keeps same-title events separate", () => {
  const base = event(
    "UID:planning@example.test",
    "DTSTAMP:20260501T100000Z",
    "DTSTART:20260504T090000Z",
    "RRULE:FREQ=WEEKLY;COUNT=6",
    "SUMMARY:Old planning"
  )
  const revision = event(
    "UID:planning@example.test",
    "SEQUENCE:2",
    "DTSTAMP:20260401T100000Z",
    "DTSTART:20260504T090000Z",
    "RRULE:FREQ=WEEKLY;COUNT=6",
    "EXDATE:20260518T090000Z",
    "SUMMARY:New planning",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Planning",
    "TRIGGER:-PT10M",
    "END:VALARM"
  )
  const occurrence = event(
    "UID:planning@example.test",
    "DTSTAMP:20260507T100000Z",
    "RECURRENCE-ID:20260511T090000Z",
    "DTSTART:20260511T110000Z",
    "SUMMARY:Moved planning"
  )
  const allDay = event(
    "UID:another@example.test",
    "DTSTAMP:20260501T100000Z",
    "DTSTART;VALUE=DATE:20260511",
    "DTEND;VALUE=DATE:20260513",
    "SUMMARY:New planning"
  )
  const sources = readMergeCalendar(
    calendar(base, occurrence) + calendar(revision, allDay)
  )
  const merged = mergeCalendars(sources)
  expect(merged.duplicates).toBe(1)
  expect(merged.count).toBe(3)
  const events = readCalendar(merged.output!)
  expect(events.map(({ title }) => title)).toEqual([
    "New planning",
    "Moved planning",
    "New planning",
  ])
  expect(events[1]?.recurrenceId?.value).toBe("2026-05-11T09:00:00Z")
  expect(events[1]?.start?.value).toBe("2026-05-11T11:00:00Z")
  expect(events[2]?.start?.value).toBe("2026-05-11")
  expect(events[2]?.end?.value).toBe("2026-05-13")
  expect(merged.output).toContain("BEGIN:VALARM")
  expect(merged.output).toContain("EXDATE:20260518T090000Z")
  expect(mergeCalendars(sources)).toEqual(merged)
})

test("breaks equal revision numbers by LAST-MODIFIED or DTSTAMP and keeps first on exact ties", () => {
  const events = ["Older", "Updated", "Tied"].map((name, index) =>
    event(
      "UID:workshop@example.test",
      index ? "LAST-MODIFIED:20260403T090000Z" : "DTSTAMP:20260401T090000Z",
      "DTSTART:20260504T090000Z",
      `SUMMARY:${name}`
    )
  )
  const result = mergeCalendars(readMergeCalendar(calendar(...events)))
  expect(result.duplicates).toBe(2)
  expect(readCalendar(result.output!)[0]?.title).toBe("Updated")
})

test("retains the matching embedded timezone and reports incompatible source files", () => {
  const local = (uid: string) =>
    event(
      `UID:${uid}`,
      "DTSTAMP:20260501T090000Z",
      "DTSTART;TZID=Office/Local:20260504T090000",
      "SUMMARY:Local"
    )
  const first = readMergeCalendar(calendar(zone("+0100"), local("a")))
  const same = readMergeCalendar(calendar(zone("+0100"), local("b")))
  const different = readMergeCalendar(calendar(zone("+0200"), local("b")))
  const implicit = readMergeCalendar(calendar(local("c")))
  const merged = mergeCalendars([...first, ...same])
  expect(merged.output?.match(/BEGIN:VTIMEZONE/g)).toHaveLength(1)
  expect(readCalendar(merged.output!).map((entry) => entry.start)).toEqual([
    { value: "2026-05-04T09:00:00", zone: "Office/Local" },
    { value: "2026-05-04T09:00:00", zone: "Office/Local" },
  ])
  expect(mergeCalendars([...first, ...different]).conflict).toEqual({
    zone: "Office/Local",
    sources: [0, 1],
  })
  expect(mergeCalendars([...first, ...implicit]).conflict?.zone).toBe(
    "Office/Local"
  )
})

test("keeps separate unknown identifiers and calendar components", () => {
  const occurrence = event(
    "DTSTAMP:20260501T090000Z",
    "DTSTART:20260504T090000Z",
    "SUMMARY:Legacy"
  )
  const todo =
    "BEGIN:VTODO\r\nUID:todo\r\nDTSTAMP:20260501T090000Z\r\nSUMMARY:Call the office\r\nEND:VTODO"
  const result = mergeCalendars(
    readMergeCalendar(calendar(occurrence, occurrence, todo))
  )
  expect(result.count).toBe(3)
  expect(result.output).toContain("BEGIN:VTODO")
})

test("matches UTC and zoned identifiers for the same edited occurrence", () => {
  const master = event(
    "UID:series",
    "DTSTAMP:20260501T090000Z",
    "DTSTART;TZID=Office/Local:20260504T090000",
    "RRULE:FREQ=WEEKLY;COUNT=4"
  )
  const override = event(
    "UID:series",
    "DTSTAMP:20260502T090000Z",
    "RECURRENCE-ID;TZID=Office/Local:20260511T090000",
    "DTSTART;TZID=Office/Local:20260511T103000",
    "SUMMARY:First override"
  )
  const fromZone = readMergeCalendar(calendar(zone("-0400"), master, override))
  const fromUtc = readMergeCalendar(
    calendar(
      event(
        "UID:series",
        "SEQUENCE:1",
        "DTSTAMP:20260502T090000Z",
        "DTSTART:20260504T130000Z",
        "RRULE:FREQ=WEEKLY;COUNT=4"
      ),
      event(
        "UID:series",
        "SEQUENCE:1",
        "DTSTAMP:20260503T090000Z",
        "RECURRENCE-ID:20260511T130000Z",
        "DTSTART:20260511T150000Z",
        "SUMMARY:Revised override"
      )
    )
  )
  const merged = mergeCalendars([...fromZone, ...fromUtc])
  expect(merged.duplicates).toBe(2)
  const result = readCalendar(merged.output!)
  expect(result.map((entry) => entry.recurrenceId?.value)).toEqual([
    undefined,
    "2026-05-11T13:00:00Z",
  ])
  expect(result[1]?.title).toBe("Revised override")

  const masterOnly = readMergeCalendar(
    calendar(
      event(
        "UID:series",
        "SEQUENCE:2",
        "DTSTAMP:20260502T090000Z",
        "DTSTART:20260504T130000Z",
        "RRULE:FREQ=WEEKLY;COUNT=4"
      )
    )
  )
  const resultWithOldOverride = readCalendar(
    mergeCalendars([...fromZone, ...masterOnly]).output!
  )
  expect(resultWithOldOverride[1]?.recurrenceId).toEqual({
    value: "2026-05-11T13:00:00Z",
    zone: "",
  })
  expect(resultWithOldOverride[1]?.start?.value).toBe("2026-05-11T10:30:00")
})

test("keeps the exact occurrence identifier across a change to its timezone definition", () => {
  const entry = (sequence: number) =>
    event(
      "UID:series",
      "DTSTAMP:20260502T090000Z",
      `SEQUENCE:${sequence}`,
      "RECURRENCE-ID;TZID=Office/Local:20260511T090000",
      "DTSTART;TZID=Office/Local:20260511T100000"
    )
  const fromFirst = readMergeCalendar(calendar(zone("+0100"), entry(0)))
  const fromSecond = readMergeCalendar(calendar(zone("+0200"), entry(1)))
  const result = mergeCalendars([...fromFirst, ...fromSecond])
  expect(result.duplicates).toBe(1)
  expect(result.output).toContain("TZOFFSETTO:+0200")
})

test("accepts equivalent offsets and rules with different metadata or property order", () => {
  const local = (uid: string) =>
    event(
      `UID:${uid}`,
      "DTSTAMP:20260501T090000Z",
      "DTSTART;TZID=Office/Local:20260504T090000"
    )
  const first = readMergeCalendar(calendar(zone("+0100"), local("a")))
  const equivalent = zone("+0100")
    .replace("TZID:Office/Local", "TZID:Office/Local\r\nX-LIC-LOCATION:Office")
    .replace(
      "TZOFFSETFROM:+0100\r\nTZOFFSETTO:+0100",
      "TZOFFSETTO:+0100\r\nTZOFFSETFROM:+0100"
    )
  const second = readMergeCalendar(calendar(equivalent, local("b")))
  expect(
    mergeCalendars([...first, ...second]).output?.match(/BEGIN:VTIMEZONE/g)
  ).toHaveLength(1)
})

test("rejects a scheduling action whose meaning depends on the calendar METHOD", () => {
  const canceled = calendar(
    event(
      "UID:series",
      "SEQUENCE:2",
      "DTSTAMP:20260502T090000Z",
      "STATUS:CANCELLED"
    )
  ).replace("VERSION:2.0", "VERSION:2.0\r\nMETHOD:CANCEL")
  expect(() => readMergeCalendar(canceled)).toThrow(
    "Expected a calendar export"
  )
})

test("checks timezone definitions used by exported recurrence IDs", () => {
  const edited = event(
    "UID:series",
    "DTSTAMP:20260502T090000Z",
    "RECURRENCE-ID;TZID=Office/Local:20260511T090000",
    "DTSTART:20260511T100000Z"
  )
  const master = event(
    "UID:series",
    "DTSTAMP:20260502T090000Z",
    "DTSTART:20260504T080000Z",
    "RRULE:FREQ=WEEKLY;COUNT=3"
  )
  const unrelated = event(
    "UID:another",
    "DTSTAMP:20260502T090000Z",
    "DTSTART;TZID=Office/Local:20260512T090000"
  )
  const fromFirst = readMergeCalendar(calendar(zone("+0100"), edited))
  const fromSecond = readMergeCalendar(
    calendar(zone("+0200"), master, unrelated)
  )
  const result = mergeCalendars([...fromFirst, ...fromSecond])
  expect(result.conflict).toBeUndefined()
  expect(result.output).toContain("RECURRENCE-ID:20260511T080000Z")
  expect(result.output).toContain("TZOFFSETTO:+0200")
  expect(result.output).not.toContain("TZOFFSETTO:+0100")
})
