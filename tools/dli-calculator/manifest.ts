import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "sprout",
  relatedTools: [
    "electricity-cost-calculator",
    "plant-spacing-calculator",
    "sunrise-sunset-calculator",
    "room-lighting-calculator",
  ],
  tags: [
    "DLI calculator",
    "daily light integral",
    "PPFD to DLI",
    "grow light",
    "photoperiod",
    "PAR",
    "supplemental lighting",
    "greenhouse",
  ],
})
