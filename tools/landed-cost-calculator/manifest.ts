import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "box",
  relatedTools: [
    "gross-margin-markup-calculator",
    "cbm-calculator",
    "dimensional-weight-calculator",
    "unit-price-calculator",
  ],
  tags: [
    "landed cost calculator",
    "import costs",
    "freight",
    "customs duties",
    "shipping insurance",
    "cost per unit",
    "inventory losses",
    "supplier quote",
  ],
})
