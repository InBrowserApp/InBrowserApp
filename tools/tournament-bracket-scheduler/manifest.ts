import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "list-tree",
  relatedTools: [
    "basketball-tactics-board",
    "football-tactics-board",
    "volleyball-rotation-diagram",
  ],
  tags: [
    "tournament bracket generator",
    "tournament schedule maker",
    "single elimination bracket",
    "round robin schedule generator",
    "knockout bracket",
    "fixture generator",
    "match schedule csv",
  ],
})
