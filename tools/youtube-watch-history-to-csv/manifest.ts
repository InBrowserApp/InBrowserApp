import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "video",
  tags: [
    "YouTube watch history",
    "Google Takeout",
    "watch-history.html",
    "watch-history.json",
    "YouTube Music",
    "video ID",
    "channel",
    "CSV",
    "Excel",
  ],
  relatedTools: [
    "chrome-history-to-csv-converter",
    "csv-editor",
    "csv-column-redactor",
    "csv-to-xlsx-converter",
  ],
})
