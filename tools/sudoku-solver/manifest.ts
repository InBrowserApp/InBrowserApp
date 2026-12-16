import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["math"],
  icon: "grid-3x3",
  relatedTools: ["stopwatch", "chess-board-editor"],
  tags: [
    "sudoku solver",
    "sudoku checker",
    "sudoku solution",
    "9x9 sudoku",
    "sudoku hint",
    "unique solution",
    "number puzzle",
  ],
})
