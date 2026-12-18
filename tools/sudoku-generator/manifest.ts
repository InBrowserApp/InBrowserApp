import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["pdf"],
  icon: "grid-3x3",
  relatedTools: [
    "sudoku-solver",
    "maze-generator",
    "word-search-maker",
    "math-worksheet-generator",
  ],
  tags: [
    "sudoku generator",
    "printable sudoku",
    "9x9 sudoku",
    "number puzzle",
    "sudoku worksheet",
    "sudoku with answers",
    "PDF",
  ],
})
