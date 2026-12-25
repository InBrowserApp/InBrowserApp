import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "footprints",
  relatedTools: [
    "running-pace-calculator",
    "unit-converter",
    "speed-distance-time-calculator",
  ],
  tags: [
    "steps to miles",
    "steps to km",
    "kilometers to steps",
    "miles to steps",
    "walking distance",
    "step length",
    "pedometer",
    "10000 steps",
  ],
})
