import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "layers",
  relatedTools: [
    "reorder-point-calculator",
    "eoq-calculator",
    "inventory-turnover-calculator",
    "standard-deviation-percentile-calculator",
  ],
  tags: [
    "safety stock",
    "buffer stock",
    "inventory",
    "lead time",
    "demand variability",
    "service level",
    "reorder point",
    "stockout",
  ],
})
