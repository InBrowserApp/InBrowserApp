import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "ruler",
  relatedTools: [
    "fraction-calculator",
    "math-worksheet-generator",
    "graph-paper-generator",
  ],
  tags: [
    "number line generator",
    "printable number line",
    "negative numbers",
    "fraction number line",
    "blank number line",
    "skip counting",
    "math worksheet",
  ],
})
