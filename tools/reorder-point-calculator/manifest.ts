import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "box",
  relatedTools: [
    "unit-price-calculator",
    "business-days-calculator",
    "gross-margin-markup-calculator",
    "break-even-calculator",
  ],
  tags: [
    "reorder point",
    "ROP",
    "safety stock",
    "inventory management",
    "lead time demand",
    "restock",
    "inventory position",
    "replenishment",
  ],
})
