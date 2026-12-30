import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "columns-2",
  tags: [
    "Trello board export",
    "Trello JSON to CSV",
    "cards",
    "lists",
    "members",
    "Kanban",
    "Excel",
    "Google Sheets",
  ],
  relatedTools: [
    "csv-editor",
    "csv-column-redactor",
    "csv-to-xlsx-converter",
    "json-to-csv-converter",
  ],
})
