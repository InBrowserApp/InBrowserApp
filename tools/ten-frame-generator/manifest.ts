import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "grid-3x3",
  relatedTools: [
    "number-line-generator",
    "printable-hundreds-chart",
    "math-worksheet-generator",
    "printable-flashcard-maker",
  ],
  tags: [
    "ten frame",
    "double ten frame",
    "dot cards",
    "making ten",
    "number sense",
    "subitizing",
    "counting",
    "kindergarten math",
  ],
})
