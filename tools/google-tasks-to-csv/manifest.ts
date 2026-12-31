import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "list-todo",
  relatedTools: [
    "csv-editor",
    "csv-column-redactor",
    "csv-to-xlsx-converter",
    "json-to-csv-converter",
    "google-keep-to-markdown",
  ],
  tags: [
    "Google Tasks to CSV",
    "Google Takeout",
    "Tasks.json",
    "export tasks to Excel",
    "task lists",
    "subtasks",
    "Google Sheets",
  ],
})
