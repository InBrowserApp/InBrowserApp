import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  secondaryCategories: ["time"],
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "running-pace-calculator",
    "stopwatch",
    "fit-viewer",
    "heart-rate-zone-calculator",
  ],
  icon: "timer",
  tags: [
    "race predictor",
    "running",
    "equivalent race times",
    "Riegel formula",
    "5K",
    "10K",
    "half marathon",
    "marathon pace",
  ],
})
