import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "circle-dot",
  tags: [
    "bowling score calculator",
    "ten-pin bowling",
    "10 pin scorecard",
    "strike",
    "spare",
    "maximum possible score",
    "bowling scorer",
  ],
  relatedTools: [
    "online-scoreboard",
    "tournament-bracket-scheduler",
    "random-team-generator",
    "tally-counter",
  ],
})
