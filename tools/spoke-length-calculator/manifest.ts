import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "bike",
  tags: [
    "spoke length calculator",
    "wheel building",
    "bicycle spokes",
    "rim ERD",
    "hub flange",
    "J-bend",
    "spoke lacing",
    "3 cross",
  ],
  relatedTools: [
    "bike-gear-calculator",
    "triangle-calculator",
    "unit-converter",
  ],
})
