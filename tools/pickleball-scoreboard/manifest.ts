import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "pickleball",
  relatedTools: [
    "doubles-rotation-generator",
    "online-scoreboard",
    "tennis-scoreboard",
    "tournament-bracket-scheduler",
  ],
  tags: [
    "pickleball scoreboard",
    "pickleball score keeper",
    "side-out scoring",
    "pickleball doubles",
    "pickleball singles",
    "server number",
    "service rotation",
  ],
})
