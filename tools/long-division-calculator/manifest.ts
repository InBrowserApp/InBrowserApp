import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "divide",
  tags: [
    "long division",
    "division with remainders",
    "quotient",
    "dividend",
    "divisor",
    "written division",
    "partial products",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "fraction-calculator",
    "multiplication-chart",
    "math-worksheet-generator",
  ],
})
