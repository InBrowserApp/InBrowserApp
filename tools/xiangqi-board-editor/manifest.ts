import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "chess-rook",
  tags: [
    "xiangqi",
    "chinese chess",
    "cờ tướng",
    "position",
    "diagram",
    "FEN",
    "PNG",
  ],
  relatedGroups: ["game-position-editors"],
})
