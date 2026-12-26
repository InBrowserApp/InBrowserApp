import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["games"],
  relatedGroups: ["time-calculations"],
  icon: "footprints",
  tags: [
    "run walk calculator",
    "run/walk pace",
    "walk breaks",
    "run walk run",
    "Galloway method",
    "interval running",
    "5K",
    "marathon",
    "min/km",
    "min/mile",
  ],
  relatedTools: [
    "interval-timer",
    "running-pace-calculator",
    "race-time-predictor",
    "stopwatch",
  ],
})
