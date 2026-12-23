import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "csv to xml",
    "tsv to xml",
    "XML converter",
    "spreadsheet",
    "XML generator",
  ],
  relatedGroups: ["spreadsheet-data", "json-xml"],
  relatedTools: [
    "xml-to-csv-converter",
    "csv-editor",
    "xml-schema-validator",
    "csv-to-json-converter",
  ],
})
