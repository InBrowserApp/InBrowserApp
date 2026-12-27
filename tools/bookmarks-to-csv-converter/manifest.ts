import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "bookmark",
  relatedGroups: ["urls"],
  relatedTools: [
    "bookmarks-html-generator",
    "csv-editor",
    "html-link-extractor",
    "csv-duplicate-remover",
  ],
  tags: [
    "bookmarks to CSV",
    "favorites to Excel",
    "Chrome bookmarks",
    "Firefox bookmarks",
    "Edge favorites",
    "Netscape bookmarks HTML",
    "folder paths",
  ],
})
