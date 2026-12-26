import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "ruler",
  tags: [
    "AWG",
    "American wire gauge",
    "wire size chart",
    "AWG to mm",
    "AWG to mm²",
    "wire diameter",
    "cross-sectional area",
    "mm2 to AWG",
  ],
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "dc-voltage-drop-calculator",
    "ohms-law-calculator",
    "circle-calculator",
  ],
})
