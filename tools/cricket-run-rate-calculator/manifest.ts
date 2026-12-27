import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "gauge",
  relatedTools: [
    "online-scoreboard",
    "random-team-generator",
    "tournament-bracket-scheduler",
    "tally-counter",
  ],
  tags: [
    "cricket run rate calculator",
    "required run rate",
    "current run rate",
    "CRR",
    "RRR",
    "cricket chase",
    "overs to balls",
    "projected score",
    "T20",
    "ODI",
  ],
})
