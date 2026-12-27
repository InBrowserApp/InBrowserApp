import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "columns-2",
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "csv-editor",
    "text-encoding-converter",
    "csv-delimiter-converter",
    "csv-to-xlsx-converter",
  ],
  tags: [
    "fixed width to CSV",
    "fixed length records",
    "FWF",
    "flat file",
    "column widths",
    "TXT to CSV",
    "PRN",
  ],
})
