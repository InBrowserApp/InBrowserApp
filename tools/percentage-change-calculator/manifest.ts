import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["finance"],
  relatedGroups: ["numeric-calculations", "pricing-calculations"],
  relatedTools: ["gross-margin-markup-calculator"],
  icon: "arrow-left-right",
  tags: [
    "percentage change",
    "percent increase",
    "percent decrease",
    "starting value",
    "difference",
  ],
})
