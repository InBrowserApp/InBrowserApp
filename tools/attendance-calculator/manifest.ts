import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "calendar-days",
  tags: [
    "attendance percentage",
    "class attendance",
    "attendance calculator",
    "75% attendance",
    "absences",
    "classes needed",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "final-grade-calculator",
    "percentage-calculator",
    "gpa-calculator",
  ],
})
