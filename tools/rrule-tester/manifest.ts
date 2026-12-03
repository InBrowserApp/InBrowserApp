import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  tags: [
    "rrule",
    "recurrence rule",
    "ical",
    "icalendar",
    "dtstart",
    "daylight saving time",
    "timezone",
    "calendar",
  ],
  relatedGroups: ["calendar-files"],
  relatedTools: [
    "ical-event-generator",
    "ics-calendar-viewer",
    "cron-expression-parser",
  ],
})
