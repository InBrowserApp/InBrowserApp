import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "volleyball",
  relatedTools: [
    "volleyball-rotation-diagram",
    "online-scoreboard",
    "tournament-bracket-scheduler",
    "table-tennis-scoreboard",
  ],
  tags: [
    "volleyball scoreboard",
    "volleyball score keeper",
    "indoor volleyball",
    "rally scoring",
    "volleyball sets",
    "deciding set",
    "volleyball counter",
  ],
})
