import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["time"],
  icon: "sun",
  relatedTools: ["moon-phase-calculator", "world-clock", "time-zone-converter"],
  tags: [
    "sunrise time",
    "sunset time",
    "sunrise sunset calculator",
    "dawn",
    "dusk",
    "daylight hours",
    "day length",
    "civil twilight",
    "midnight sun",
    "polar night",
    "solar calculator",
  ],
})
