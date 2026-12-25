import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "table-2",
  tags: [
    "excel",
    "extract formulas",
    "xlsx",
    "xlsm",
    "formula audit",
    "worksheets",
    "csv",
  ],
  relatedTools: [
    "xlsx-viewer",
    "compare-excel-workbooks",
    "spreadsheet-data-export",
  ],
})
