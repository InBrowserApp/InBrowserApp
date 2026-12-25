import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "dumbbell",
  tags: [
    "one rep max calculator",
    "1RM",
    "estimated 1RM",
    "Epley formula",
    "bench press",
    "squat",
    "deadlift",
    "strength training",
    "lifting percentages",
  ],
  relatedTools: [
    "interval-timer",
    "unit-converter",
    "heart-rate-zone-calculator",
  ],
})
