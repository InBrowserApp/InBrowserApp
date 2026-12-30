import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "bookmark",
  tags: [
    "Chrome bookmarks recovery",
    "Bookmarks.bak",
    "JSON to HTML bookmarks",
    "Edge favorites",
    "Chromium",
    "Netscape bookmarks",
    "browser migration",
  ],
  relatedGroups: ["urls"],
  relatedTools: [
    "bookmarks-to-csv-converter",
    "bookmarks-html-generator",
    "chrome-history-to-csv-converter",
  ],
})
