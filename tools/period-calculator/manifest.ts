import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-age-calculator",
    "printable-monthly-calendar",
    "pregnancy-due-date-calculator",
  ],
  tags: [
    "period calculator",
    "menstrual cycle calculator",
    "next period",
    "period calendar",
    "period predictor",
    "cycle length",
    "menstruation",
  ],
})
