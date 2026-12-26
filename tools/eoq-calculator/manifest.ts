import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "layers",
  tags: [
    "EOQ calculator",
    "economic order quantity",
    "optimal order quantity",
    "inventory management",
    "holding cost",
    "ordering cost",
    "pack size",
    "lot sizing",
  ],
  relatedTools: [
    "reorder-point-calculator",
    "unit-price-calculator",
    "break-even-calculator",
  ],
})
