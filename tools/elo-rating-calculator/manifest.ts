import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["math"],
  icon: "chart-no-axes-column-increasing",
  tags: [
    "Elo rating calculator",
    "Elo change",
    "expected score",
    "K-factor",
    "chess rating",
    "rating gain",
    "Elo points",
    "match prediction",
  ],
  relatedTools: [
    "online-chess-clock",
    "chess-board-editor",
    "tournament-bracket-scheduler",
    "online-scoreboard",
  ],
})
