import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "dumbbell",
  tags: [
    "barbell plate calculator",
    "weight plates",
    "barbell loading",
    "plates per side",
    "bench press",
    "squat",
    "deadlift",
    "gym",
  ],
  relatedTools: ["one-rep-max-calculator", "interval-timer", "unit-converter"],
})
