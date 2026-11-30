import { calendarExample } from "@workspace/icalendar/example"

const update = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//InBrowser.App//Example//EN",
  "BEGIN:VEVENT",
  "UID:planning@example.com",
  "DTSTAMP:20260502T120000Z",
  "SEQUENCE:1",
  "DTSTART;TZID=America/New_York:20260512T100000",
  "DTEND;TZID=America/New_York:20260512T103000",
  "RRULE:FREQ=WEEKLY;COUNT=3",
  "SUMMARY:Project planning",
  "LOCATION:Studio 3",
  "END:VEVENT",
  "BEGIN:VEVENT",
  "UID:planning@example.com",
  "DTSTAMP:20260503T120000Z",
  "SEQUENCE:1",
  "RECURRENCE-ID;TZID=America/New_York:20260519T100000",
  "DTSTART;TZID=America/New_York:20260519T140000",
  "DTEND;TZID=America/New_York:20260519T143000",
  "SUMMARY:Project planning (rescheduled)",
  "LOCATION:Studio 5",
  "END:VEVENT",
  "END:VCALENDAR",
  "",
].join("\r\n")

export function sampleFiles() {
  return [
    new File([calendarExample], "sample-original-calendar.ics", {
      type: "text/calendar",
    }),
    new File([update], "sample-updated-calendar.ics", {
      type: "text/calendar",
    }),
  ]
}
