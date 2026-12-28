import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  relatedGroups: ["spreadsheet-data"],
  icon: "layers",
  tags: [
    "CSV to Anki",
    "APKG",
    "Anki deck",
    "flashcards",
    "Excel to Anki",
    "TSV",
    "vocabulary",
    "spaced repetition",
  ],
  relatedTools: [
    "flashcard-maker",
    "printable-flashcard-maker",
    "csv-editor",
    "spreadsheet-data-export",
  ],
})
