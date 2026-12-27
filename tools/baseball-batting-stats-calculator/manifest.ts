import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "circle-dot",
  tags: [
    "batting average calculator",
    "baseball stats",
    "softball hitting",
    "on-base percentage",
    "slugging percentage",
    "OPS calculator",
    "total bases",
    "slash line",
  ],
  relatedTools: [
    "online-scoreboard",
    "tally-counter",
    "random-team-generator",
    "tournament-bracket-scheduler",
  ],
})
