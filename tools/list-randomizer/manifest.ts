import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  secondaryCategories: ["text"],
  relatedGroups: ["random-selection"],
  relatedTools: [
    "random-name-picker",
    "random-team-generator",
    "text-line-sorter",
    "list-comparer",
  ],
  icon: "shuffle",
  tags: [
    "list randomizer",
    "shuffle list",
    "random order",
    "shuffle lines",
    "randomize names",
    "draft order",
    "speaking order",
    "random permutation",
  ],
})
