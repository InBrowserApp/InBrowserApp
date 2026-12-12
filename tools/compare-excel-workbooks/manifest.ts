import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "file-diff",
  tags: [
    "excel",
    "compare workbooks",
    "xlsx",
    "xlsm",
    "spreadsheet diff",
    "formulas",
    "cell changes",
    "worksheets",
  ],
  relatedGroups: ["spreadsheet-comparison"],
  relatedTools: ["compare-excel-csv", "xlsx-viewer", "spreadsheet-data-export"],
})
