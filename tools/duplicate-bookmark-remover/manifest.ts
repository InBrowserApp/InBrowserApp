import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "bookmark",
  relatedGroups: ["urls"],
  tags: [
    "duplicate bookmark remover",
    "bookmark duplicates",
    "deduplicate bookmarks",
    "remove duplicate favorites",
    "clean up bookmarks",
    "Chrome bookmarks",
    "Firefox bookmarks",
    "Edge favorites",
    "Netscape bookmarks HTML",
  ],
  relatedTools: [
    "bookmarks-to-csv-converter",
    "bookmarks-html-generator",
    "chrome-bookmarks-to-html-converter",
    "firefox-bookmarks-to-html-converter",
  ],
})
