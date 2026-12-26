import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "cog",
  relatedTools: [
    "work-hours-calculator",
    "weighted-average-calculator",
    "pareto-chart-maker",
    "rotating-shift-schedule-generator",
  ],
  tags: [
    "OEE calculator",
    "overall equipment effectiveness",
    "manufacturing",
    "downtime",
    "ideal cycle time",
    "availability",
    "performance",
    "quality loss",
  ],
})
