import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "work-hours-calculator",
    "ical-event-generator",
    "iso-week-number-calculator",
  ],
  tags: [
    "rotating shift",
    "shift schedule",
    "shift pattern",
    "rota",
    "days off",
    "2-2-3",
  ],
})
