import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "thermometer",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "specific-heat-calculator",
    "metal-weight-calculator",
    "unit-converter",
    "hookes-law-calculator",
  ],
  tags: [
    "linear thermal expansion",
    "thermal contraction",
    "coefficient of thermal expansion",
    "CTE",
    "length change",
    "pipe expansion",
    "steel",
    "temperature difference",
  ],
})
