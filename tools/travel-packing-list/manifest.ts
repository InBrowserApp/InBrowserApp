import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "backpack",
  tags: [
    "travel packing list",
    "packing list generator",
    "vacation packing checklist",
    "what to pack",
    "printable packing list",
    "travel essentials",
    "holiday checklist",
    "suitcase",
  ],
  relatedTools: [
    "travel-budget-calculator",
    "backpacking-weight-calculator",
    "printable-checklist-maker",
    "online-to-do-list",
  ],
})
