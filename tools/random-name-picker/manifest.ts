import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  secondaryCategories: ["games"],
  icon: "disc",
  relatedGroups: ["random-selection"],
  relatedTools: [
    "random-team-generator",
    "random-name-generator",
    "random-number-generator",
  ],
  tags: [
    "random name picker",
    "spinning wheel",
    "name wheel",
    "random choice",
    "raffle",
    "classroom",
    "draw names",
  ],
})
