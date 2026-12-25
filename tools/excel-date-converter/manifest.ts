import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["time"],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "xlsx-viewer",
    "excel-column-converter",
    "unix-timestamp-converter",
    "csv-editor",
  ],
  icon: "calendar-clock",
  tags: [
    "Excel date converter",
    "serial number to date",
    "date to serial number",
    "Excel timestamp",
    "1900 date system",
    "1904 date system",
    "fractional day",
  ],
})
