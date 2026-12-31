import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "flag",
  relatedTools: [
    "online-scoreboard",
    "random-team-generator",
    "tournament-bracket-scheduler",
    "tally-counter",
  ],
  tags: [
    "golf scorecard",
    "online golf score keeper",
    "golf score calculator",
    "stroke play",
    "golf scoring",
    "9 hole",
    "18 hole",
    "par",
    "birdie",
    "bogey",
  ],
})
