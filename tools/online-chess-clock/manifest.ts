import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  secondaryCategories: ["time"],
  icon: "chess-knight",
  relatedTools: ["chess-board-editor", "online-scoreboard", "timer"],
  tags: [
    "chess clock",
    "chess timer",
    "game clock",
    "two player timer",
    "Fischer increment",
    "blitz",
    "rapid chess",
  ],
})
