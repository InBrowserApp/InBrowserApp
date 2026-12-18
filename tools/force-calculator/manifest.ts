import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "gauge",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "kinetic-energy-calculator",
    "speed-distance-time-calculator",
    "unit-converter",
  ],
  tags: [
    "force calculator",
    "net force",
    "F = ma",
    "Newton's second law",
    "mass",
    "acceleration",
    "newtons",
    "pound-force",
    "classical mechanics",
  ],
})
