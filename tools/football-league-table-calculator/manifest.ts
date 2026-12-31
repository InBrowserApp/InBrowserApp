import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "list-ordered",
  relatedTools: [
    "tournament-bracket-scheduler",
    "online-scoreboard",
    "football-tactics-board",
    "elo-rating-calculator",
  ],
  tags: [
    "football league table calculator",
    "soccer standings",
    "group stage calculator",
    "round robin standings",
    "points table",
    "goal difference",
    "football results",
  ],
})
