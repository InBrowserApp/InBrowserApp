import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "bookmark",
  tags: [
    "Firefox bookmarks recovery",
    "JSONLZ4",
    "JSON to HTML bookmarks",
    "Mozilla Places",
    "mozLz4",
    "Netscape bookmarks",
    "browser migration",
  ],
  relatedGroups: ["urls"],
  relatedTools: [
    "bookmarks-to-csv-converter",
    "bookmarks-html-generator",
    "chrome-bookmarks-to-html-converter",
  ],
})
