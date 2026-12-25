import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-age-calculator",
    "countdown-to-date",
    "printable-monthly-calendar",
  ],
  tags: [
    "pregnancy due date calculator",
    "estimated due date",
    "EDD",
    "last menstrual period",
    "LMP",
    "gestational age",
    "pregnancy weeks",
    "cycle length",
  ],
})
