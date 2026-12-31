import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "layers",
  tags: [
    "APKG to CSV",
    "Anki to CSV",
    "Anki deck export",
    "Anki to Excel",
    "flashcards",
    "vocabulary list",
    "Anki notes",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-to-anki-converter",
    "csv-editor",
    "csv-to-xlsx-converter",
    "printable-flashcard-maker",
  ],
})
