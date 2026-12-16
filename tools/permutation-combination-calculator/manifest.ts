import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["probability-distribution-calculator", "fraction-calculator"],
  icon: "shuffle",
  tags: [
    "permutations",
    "combinations",
    "nCr",
    "nPr",
    "binomial coefficient",
    "combinatorics",
    "with repetition",
    "factorial",
  ],
})
