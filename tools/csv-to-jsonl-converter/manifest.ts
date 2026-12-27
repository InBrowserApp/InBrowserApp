import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "CSV to JSONL",
    "CSV to NDJSON",
    "JSON Lines",
    "TSV",
    "spreadsheet",
    "newline-delimited JSON",
  ],
  relatedGroups: ["json-csv"],
  relatedTools: [
    "jsonl-to-csv-converter",
    "csv-to-json-converter",
    "jsonl-viewer",
    "json-jsonl-converter",
  ],
})
