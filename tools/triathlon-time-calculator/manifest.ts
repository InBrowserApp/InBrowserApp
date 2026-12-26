import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["time"],
  relatedGroups: ["time-calculations"],
  icon: "timer",
  relatedTools: [
    "swim-pace-calculator",
    "running-pace-calculator",
    "race-time-predictor",
    "fit-viewer",
  ],
  tags: [
    "triathlon calculator",
    "race time",
    "triathlon splits",
    "swim bike run",
    "cycling speed",
    "swim pace",
    "running pace",
    "T1",
    "T2",
    "sprint triathlon",
    "70.3",
    "140.6",
  ],
})
