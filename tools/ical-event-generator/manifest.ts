import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["calendar-files"],
  relatedTools: ["ics-calendar-viewer", "ics-merger"],
  icon: "clock3",
  tags: ["calendar", "event", "generator", "ical", "ics", "reminder", "time"],
})
