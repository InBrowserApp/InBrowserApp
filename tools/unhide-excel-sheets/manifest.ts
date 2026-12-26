import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "eye",
  tags: [
    "unhide sheets",
    "hidden worksheets",
    "VeryHidden",
    "Excel",
    "XLSX",
    "show all tabs",
    "workbook",
  ],
  relatedTools: [
    "xlsx-viewer",
    "excel-formula-extractor",
    "excel-comment-extractor",
    "excel-workbook-splitter",
  ],
})
