import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["spreadsheet"],
  icon: "list-tree",
  relatedGroups: ["opml"],
  tags: [
    "YouTube subscriptions to OPML",
    "Google Takeout",
    "subscriptions.csv",
    "YouTube RSS feeds",
    "Atom feeds",
    "RSS reader",
    "CSV to OPML",
    "channel subscriptions",
  ],
  relatedTools: [
    "opml-editor",
    "youtube-watch-history-to-csv",
    "csv-editor",
    "youtube-watch-history-stats",
  ],
})
