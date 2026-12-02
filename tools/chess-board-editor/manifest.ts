import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "chess-knight",
  tags: ["chess", "chessboard", "position", "game record", "FEN", "PGN"],
  relatedGroups: ["board-game-editors"],
})
