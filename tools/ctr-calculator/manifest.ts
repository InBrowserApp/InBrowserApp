import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["web"],
  icon: "mouse-pointer-click",
  relatedTools: [
    "cpm-calculator",
    "roas-calculator",
    "percentage-change-calculator",
    "weighted-average-calculator",
  ],
  tags: [
    "CTR calculator",
    "click-through rate",
    "clickthrough rate",
    "clicks",
    "impressions",
    "combined CTR",
    "search performance",
    "campaign reporting",
  ],
})
