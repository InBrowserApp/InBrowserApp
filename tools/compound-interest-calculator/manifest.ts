import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: ["bill-splitter"],
  icon: "chart-no-axes-column-increasing",
  tags: ["finance", "savings", "investment", "compound interest", "calculator"],
})
