import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "grid-3x3",
  relatedTools: [
    "number-line-generator",
    "math-worksheet-generator",
    "multiplication-chart",
    "printable-fraction-strips",
  ],
  tags: [
    "hundreds chart",
    "100 chart",
    "hundred square",
    "120 chart",
    "printable number chart",
    "blank number grid",
    "skip counting",
    "missing numbers worksheet",
  ],
})
