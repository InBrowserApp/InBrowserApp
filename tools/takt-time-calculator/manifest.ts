import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "timer",
  tags: [
    "takt time calculator",
    "production rate",
    "cycle time vs takt time",
    "customer demand",
    "lean manufacturing",
    "production capacity",
    "shift planning",
    "line balancing",
  ],
  relatedTools: [
    "oee-calculator",
    "work-hours-calculator",
    "rotating-shift-schedule-generator",
  ],
})
