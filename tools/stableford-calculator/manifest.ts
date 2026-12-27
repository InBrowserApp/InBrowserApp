import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "goal",
  tags: [
    "golf",
    "Stableford points",
    "golf scorecard",
    "net score",
    "playing handicap",
    "stroke index",
    "9 holes",
    "18 holes",
  ],
  relatedTools: [
    "online-scoreboard",
    "tournament-bracket-scheduler",
    "random-team-generator",
  ],
})
