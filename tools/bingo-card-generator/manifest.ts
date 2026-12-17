import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["random", "pdf"],
  icon: "layout-grid",
  relatedTools: [
    "flashcard-maker",
    "list-randomizer",
    "random-name-picker",
    "random-team-generator",
  ],
  tags: [
    "bingo card generator",
    "bingo maker",
    "printable bingo cards",
    "word bingo",
    "custom bingo",
    "classroom",
    "vocabulary",
    "PDF",
    "3x3",
    "5x5",
  ],
})
