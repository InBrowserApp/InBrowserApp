import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  relatedGroups: ["spreadsheet-data"],
  icon: "list-todo",
  tags: [
    "CSV to Aiken",
    "Moodle quiz",
    "Excel to Aiken",
    "multiple choice questions",
    "question bank",
    "TSV",
    "MCQ",
  ],
  relatedTools: [
    "csv-editor",
    "spreadsheet-data-export",
    "flashcard-maker",
    "csv-to-text-template",
  ],
})
