import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "calendar-clock",
  relatedTools: [
    "inventory-turnover-calculator",
    "cash-runway-calculator",
    "reorder-point-calculator",
    "gross-margin-markup-calculator",
  ],
  tags: [
    "cash conversion cycle",
    "CCC",
    "cash to cash cycle",
    "working capital",
    "operating cycle",
    "days inventory outstanding",
    "days sales outstanding",
    "days payable outstanding",
    "DIO",
    "DSO",
    "DPO",
  ],
})
