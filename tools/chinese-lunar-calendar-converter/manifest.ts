import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: ["date-age-calculator", "business-days-calculator"],
  tags: [
    "Chinese lunar calendar",
    "Gregorian date",
    "lunisolar",
    "leap month",
    "lunar birthday",
    "农历",
    "農曆",
  ],
})
