import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["calendar-files"],
  relatedTools: ["ics-calendar-viewer", "ics-merger"],
  icon: "arrow-left-right",
  tags: [
    "ics",
    "ical",
    "icalendar",
    "calendar",
    "csv",
    "spreadsheet",
    "converter",
  ],
})
