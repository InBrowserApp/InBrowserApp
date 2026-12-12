import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "pdf",
    "table",
    "extract",
    "combine pages",
    "multipage table",
    "repeated headers",
    "excel",
    "xlsx",
    "csv",
    "spreadsheet",
  ],
  relatedGroups: ["pdf-content-extraction", "spreadsheet-data"],
  relatedTools: ["pdf-ocr", "pdf-text-extractor", "csv-to-xlsx-converter"],
})
