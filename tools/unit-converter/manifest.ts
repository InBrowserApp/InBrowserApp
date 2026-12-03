import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "ruler",
  tags: [
    "unit converter",
    "measurement",
    "length",
    "weight",
    "temperature",
    "metric imperial",
  ],
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "significant-figures-calculator",
    "screen-size-ppi-calculator",
  ],
})
