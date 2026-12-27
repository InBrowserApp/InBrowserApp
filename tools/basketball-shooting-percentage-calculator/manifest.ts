import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "circle-dot",
  tags: [
    "basketball shooting percentage",
    "field goal percentage calculator",
    "FG%",
    "effective field goal percentage",
    "eFG%",
    "true shooting percentage",
    "TS%",
    "free throw percentage",
    "three point percentage",
    "basketball stats",
  ],
  relatedTools: [
    "basketball-tactics-board",
    "online-scoreboard",
    "tally-counter",
    "tournament-bracket-scheduler",
  ],
})
