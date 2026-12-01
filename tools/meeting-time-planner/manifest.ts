import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-zones"],
  relatedTools: ["time-zone-converter", "ical-event-generator"],
  icon: "clock3",
  tags: [
    "meeting",
    "schedule",
    "planner",
    "timezone",
    "working hours",
    "availability",
    "overlap",
    "DST",
  ],
})
