import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "random",
  secondaryCategories: ["games"],
  icon: "dices",
  relatedGroups: ["random-selection"],
  relatedTools: [
    "flip-a-coin",
    "random-number-generator",
    "probability-distribution-calculator",
    "online-scoreboard",
  ],
  tags: [
    "dice roller",
    "roll a die",
    "virtual dice",
    "d6",
    "d20",
    "d100",
    "tabletop",
    "board games",
  ],
})
