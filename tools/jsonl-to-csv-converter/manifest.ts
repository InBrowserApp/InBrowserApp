import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: ["jsonl", "json lines", "ndjson", "csv", "spreadsheet", "converter"],
  relatedGroups: ["json-csv"],
  relatedTools: ["jsonl-viewer", "json-to-csv-converter", "csv-editor"],
})
