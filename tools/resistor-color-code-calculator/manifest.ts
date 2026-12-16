import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "barcode",
  relatedGroups: ["analog-circuits"],
  relatedTools: ["ohms-law-calculator", "dc-circuit-lab", "rc-rlc-bode-plot"],
  tags: [
    "resistor color code",
    "resistor colour code",
    "resistor bands",
    "resistance",
    "ohms",
    "4 band",
    "5 band",
    "6 band",
    "tolerance",
    "electronics",
  ],
})
