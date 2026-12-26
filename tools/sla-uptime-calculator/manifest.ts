import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["time"],
  icon: "activity",
  tags: [
    "SLA calculator",
    "uptime calculator",
    "downtime",
    "service availability",
    "error budget",
    "SLO",
    "five nines",
  ],
  relatedTools: [
    "time-adder",
    "time-diff-calculator",
    "business-hours-calculator",
  ],
})
