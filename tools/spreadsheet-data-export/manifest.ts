import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "table-2",
  tags: [
    "xlsx",
    "xlsm",
    "xltx",
    "xltm",
    "excel",
    "apple",
    "numbers",
    "spreadsheet",
    "csv",
    "tsv",
    "json",
    "markdown",
    "export",
    "worksheets",
    "zip",
    "local",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "excel-workbook-splitter",
    "numbers-to-xlsx-converter",
    "xlsx-viewer",
    "csv-editor",
    "csv-to-json-converter",
  ],
})
