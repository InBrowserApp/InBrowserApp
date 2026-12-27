import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "clock3",
  relatedGroups: ["urls"],
  relatedTools: [
    "bookmarks-to-csv-converter",
    "csv-editor",
    "domain-extractor",
    "json-to-csv-converter",
  ],
  tags: [
    "chrome history to CSV",
    "google takeout",
    "browser history",
    "history.json",
    "Chrome history export",
    "browsing history",
    "visit timestamps",
    "time_usec",
    "Excel",
  ],
})
