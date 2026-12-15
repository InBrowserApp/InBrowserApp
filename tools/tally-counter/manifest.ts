import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["misc"],
  relatedTools: ["stopwatch", "timer", "percentage-calculator"],
  icon: "hash",
  tags: [
    "tally counter",
    "click counter",
    "online counter",
    "hand counter",
    "headcount",
    "count clicks",
    "repetition counter",
    "inventory count",
  ],
})
