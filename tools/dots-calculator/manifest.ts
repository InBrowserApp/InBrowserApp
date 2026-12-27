import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "dumbbell",
  tags: [
    "DOTS calculator",
    "powerlifting score",
    "DOTS points",
    "powerlifting total",
    "squat",
    "bench press",
    "deadlift",
    "dynamic objective team scoring",
  ],
  relatedTools: [
    "one-rep-max-calculator",
    "barbell-plate-calculator",
    "unit-converter",
    "interval-timer",
  ],
})
