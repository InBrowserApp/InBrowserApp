import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  secondaryCategories: ["games"],
  icon: "users-round",
  relatedGroups: ["random-selection"],
  relatedTools: [
    "random-name-picker",
    "tournament-bracket-scheduler",
    "random-name-generator",
    "random-number-generator",
  ],
  tags: [
    "random teams",
    "random group generator",
    "team maker",
    "team picker",
    "classroom",
    "group splitter",
    "shuffle names",
  ],
})
