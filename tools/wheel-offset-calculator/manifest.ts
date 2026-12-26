import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "car",
  relatedTools: [
    "tire-size-calculator",
    "unit-converter",
    "fuel-economy-calculator",
  ],
  tags: [
    "wheel offset",
    "ET",
    "rim width",
    "wheel clearance",
    "wheel fitment",
    "wheel poke",
    "wheel spacers",
  ],
})
