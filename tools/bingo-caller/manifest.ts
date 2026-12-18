import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["random"],
  icon: "circle-dot",
  tags: [
    "online bingo caller",
    "bingo number generator",
    "75 ball bingo",
    "90 ball bingo",
    "bingo board",
    "bingo flashboard",
    "random draw",
  ],
  relatedTools: [
    "bingo-card-generator",
    "random-number-generator",
    "list-randomizer",
    "online-scoreboard",
  ],
})
