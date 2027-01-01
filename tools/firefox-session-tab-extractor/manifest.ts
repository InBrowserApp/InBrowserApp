import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "layers",
  tags: [
    "Firefox session recovery",
    "extract Firefox tabs",
    "sessionstore.jsonlz4",
    "recovery.jsonlz4",
    "previous.jsonlz4",
    "baklz4",
    "Firefox session to bookmarks",
    "sessionstore backups",
  ],
  relatedGroups: ["urls"],
  relatedTools: [
    "firefox-bookmarks-to-html-converter",
    "bookmarks-to-csv-converter",
    "duplicate-bookmark-remover",
  ],
})
