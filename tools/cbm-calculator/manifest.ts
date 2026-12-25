import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "box",
  tags: [
    "CBM calculator",
    "shipping volume",
    "cubic meters",
    "cubic feet",
    "carton dimensions",
    "freight",
    "packing list",
    "pallet volume",
    "CFT",
  ],
  relatedTools: [
    "dimensional-weight-calculator",
    "volume-calculator",
    "unit-converter",
  ],
})
