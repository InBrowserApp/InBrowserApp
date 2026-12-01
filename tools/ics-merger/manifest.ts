import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["calendar-files"],
  relatedTools: ["ics-calendar-viewer", "ics-csv-converter"],
  icon: "calendar-days",
  tags: [
    "ics",
    "ical",
    "icalendar",
    "calendar",
    "events",
    "merge",
    "combine",
    "deduplicate",
  ],
})
