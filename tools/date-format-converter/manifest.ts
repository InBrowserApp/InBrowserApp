import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["spreadsheet"],
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-list-generator",
    "excel-date-converter",
    "unix-timestamp-converter",
    "time-to-decimal-converter",
  ],
  tags: [
    "date format converter",
    "bulk dates",
    "reformat dates",
    "date column",
    "DD/MM/YYYY",
    "MM/DD/YYYY",
    "YYYY-MM-DD",
    "YYYYMMDD",
    "ISO 8601",
    "spreadsheet",
  ],
})
