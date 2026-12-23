import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["time"],
  icon: "banknote",
  relatedTools: [
    "work-hours-calculator",
    "hourly-to-salary-calculator",
    "time-adder",
    "percentage-change-calculator",
  ],
  tags: [
    "overtime pay calculator",
    "overtime hours",
    "time and a half",
    "double time",
    "weekly pay",
    "hourly wage",
    "gross pay",
  ],
})
