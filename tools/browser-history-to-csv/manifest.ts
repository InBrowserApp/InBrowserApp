import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "database",
  relatedGroups: ["urls"],
  relatedTools: [
    "chrome-history-to-csv-converter",
    "bookmarks-to-csv-converter",
    "sqlite-viewer",
    "csv-editor",
  ],
  tags: [
    "browser history to CSV",
    "Firefox history",
    "places.sqlite",
    "Chrome History database",
    "Edge history",
    "Chromium",
    "browsing history export",
    "SQLite",
    "Excel",
    "visit timestamps",
  ],
})
