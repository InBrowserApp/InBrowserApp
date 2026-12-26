import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "bookmark",
  relatedGroups: ["urls"],
  relatedTools: [
    "html-link-extractor",
    "url-extractor",
    "csv-editor",
    "url-tracking-cleaner",
  ],
  tags: [
    "bookmarks HTML generator",
    "CSV to bookmarks",
    "URL list to bookmarks",
    "import favorites",
    "Netscape bookmarks",
    "Chrome",
    "Firefox",
    "Edge",
    "TSV",
  ],
})
