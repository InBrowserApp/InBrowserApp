import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  icon: "tennis-ball",
  relatedTools: [
    "online-scoreboard",
    "tournament-bracket-scheduler",
    "stopwatch",
  ],
  tags: [
    "tennis scoreboard",
    "tennis score keeper",
    "tennis scoring",
    "tiebreak",
    "deuce",
    "singles",
    "tennis counter",
  ],
})
