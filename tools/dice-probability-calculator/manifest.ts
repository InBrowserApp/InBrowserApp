import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "dices",
  tags: [
    "dice probability",
    "dice odds",
    "dice sum",
    "2d6",
    "3d6",
    "d20",
    "tabletop",
    "RPG",
    "probability distribution",
  ],
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "dice-roller",
    "probability-distribution-calculator",
    "permutation-combination-calculator",
  ],
})
