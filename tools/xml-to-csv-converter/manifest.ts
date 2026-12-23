import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "xml to csv",
    "XML converter",
    "flatten XML",
    "XML to spreadsheet",
    "attributes",
    "TSV",
  ],
  relatedGroups: ["spreadsheet-data", "json-xml"],
  relatedTools: [
    "xml-to-json-converter",
    "json-to-csv-converter",
    "csv-editor",
    "csv-to-xlsx-converter",
  ],
})
