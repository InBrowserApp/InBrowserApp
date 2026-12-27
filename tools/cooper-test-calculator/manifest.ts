import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "activity",
  relatedTools: [
    "running-pace-calculator",
    "race-time-predictor",
    "heart-rate-zone-calculator",
    "stopwatch",
  ],
  tags: [
    "Cooper test",
    "12 minute run",
    "VO2 max calculator",
    "VO₂ max",
    "aerobic fitness",
    "running",
    "400 m track",
  ],
})
