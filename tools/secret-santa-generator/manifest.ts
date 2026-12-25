import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  secondaryCategories: ["games"],
  icon: "gift",
  relatedGroups: ["random-selection"],
  relatedTools: [
    "random-name-picker",
    "random-team-generator",
    "list-randomizer",
  ],
  tags: [
    "secret santa generator",
    "gift exchange",
    "draw names",
    "Kris Kringle",
    "no email",
    "exclusions",
    "Christmas",
  ],
})
