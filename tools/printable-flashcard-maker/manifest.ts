import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "printer",
  relatedTools: [
    "flashcard-maker",
    "kana-flashcard-generator",
    "math-worksheet-generator",
    "word-search-maker",
  ],
  tags: [
    "printable flashcards",
    "double-sided flashcard maker",
    "flashcards PDF",
    "duplex printing",
    "study cards",
    "vocabulary cards",
    "spreadsheet to flashcards",
    "revision cards",
  ],
})
