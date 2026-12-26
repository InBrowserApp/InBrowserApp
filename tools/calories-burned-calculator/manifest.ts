import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "activity",
  tags: [
    "calories burned calculator",
    "exercise calories",
    "MET calculator",
    "active calories",
    "walking",
    "running",
    "cycling",
    "workout",
    "kcal",
  ],
  relatedTools: [
    "running-pace-calculator",
    "heart-rate-zone-calculator",
    "steps-to-distance-calculator",
    "bmr-calculator",
  ],
})
