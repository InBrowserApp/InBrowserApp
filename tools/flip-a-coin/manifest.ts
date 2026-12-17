import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "random",
  secondaryCategories: ["games"],
  relatedGroups: ["random-selection"],
  icon: "coins",
  relatedTools: [
    "random-number-generator",
    "random-name-picker",
    "random-team-generator",
    "probability-distribution-calculator",
  ],
  tags: [
    "flip a coin",
    "coin flip",
    "heads or tails",
    "coin toss",
    "coin flipper",
    "coin flip simulator",
    "probability",
  ],
})
