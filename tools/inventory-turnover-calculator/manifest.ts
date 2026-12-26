import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "rotate-cw",
  tags: [
    "inventory turnover ratio",
    "stock turnover",
    "days inventory outstanding",
    "days sales in inventory",
    "DIO",
    "DSI",
    "average inventory",
    "cost of goods sold",
    "COGS",
  ],
  relatedTools: [
    "abc-inventory-analysis",
    "reorder-point-calculator",
    "eoq-calculator",
    "gross-margin-markup-calculator",
  ],
})
