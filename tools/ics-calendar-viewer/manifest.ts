import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["calendar-files"],
  relatedTools: ["ics-merger", "ics-csv-converter"],
  icon: "calendar-days",
  tags: ["ics", "ical", "icalendar", "calendar", "agenda", "events", "viewer"],
})
