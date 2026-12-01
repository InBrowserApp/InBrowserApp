import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: ["gross-margin-markup-calculator", "unit-price-calculator"],
  icon: "arrow-left-right",
  tags: [
    "percentage change",
    "percent increase",
    "percent decrease",
    "starting value",
    "difference",
  ],
})
