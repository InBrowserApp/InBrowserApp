import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations", "unit-conversion"],
  relatedTools: ["unit-converter", "gross-margin-markup-calculator"],
  icon: "box",
  tags: [
    "unit price",
    "shopping",
    "price comparison",
    "multipack",
    "price per unit",
  ],
})
