import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["spreadsheet-data"],
  icon: "file-pen-line",
  tags: [
    "CSV to text",
    "CSV template",
    "mail merge",
    "personalized messages",
    "bulk text generator",
    "spreadsheet rows",
    "TSV",
  ],
  relatedTools: [
    "word-template-filler",
    "csv-editor",
    "add-prefix-suffix",
    "spreadsheet-data-export",
  ],
})
