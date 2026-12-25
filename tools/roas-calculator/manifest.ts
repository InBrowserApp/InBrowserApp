import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-no-axes-column-increasing",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "cpm-calculator",
    "gross-margin-markup-calculator",
    "break-even-calculator",
    "percentage-change-calculator",
  ],
  tags: [
    "ROAS",
    "return on ad spend",
    "break-even ROAS",
    "ad revenue",
    "campaign performance",
    "advertising",
    "contribution margin",
  ],
})
