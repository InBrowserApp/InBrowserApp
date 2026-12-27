import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "circle-dot",
  tags: [
    "ERA calculator",
    "WHIP calculator",
    "baseball pitching stats",
    "softball ERA",
    "earned run average",
    "innings pitched",
    "strikeouts per nine",
    "K/BB",
  ],
  relatedTools: [
    "baseball-batting-stats-calculator",
    "online-scoreboard",
    "tally-counter",
    "tournament-bracket-scheduler",
  ],
})
