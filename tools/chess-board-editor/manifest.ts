import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  icon: "chess-knight",
  tags: ["chess", "chessboard", "position", "game record", "FEN", "PGN"],
  relatedGroups: ["game-position-editors"],
})
