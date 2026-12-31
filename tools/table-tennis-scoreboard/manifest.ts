import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "table-tennis",
  relatedTools: [
    "online-scoreboard",
    "tennis-scoreboard",
    "tournament-bracket-scheduler",
    "elo-rating-calculator",
  ],
  tags: [
    "table tennis scoreboard",
    "ping pong score keeper",
    "table tennis scoring",
    "ping pong counter",
    "deuce",
    "service rotation",
    "singles",
  ],
})
