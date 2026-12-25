import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wind",
  tags: [
    "crosswind calculator",
    "headwind",
    "tailwind",
    "wind components",
    "runway heading",
    "wind direction",
    "knots",
    "aviation",
    "wind triangle",
  ],
  relatedTools: [
    "vector-calculator",
    "unit-converter",
    "wind-chill-calculator",
  ],
})
