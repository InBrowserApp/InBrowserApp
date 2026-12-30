import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["spreadsheet"],
  icon: "film",
  tags: [
    "Letterboxd Wrapped",
    "Letterboxd diary stats",
    "diary.csv",
    "movie watching history",
    "film ratings",
    "rewatch",
    "year in review",
  ],
  relatedTools: [
    "netflix-viewing-stats",
    "goodreads-reading-stats",
    "spotify-listening-stats",
    "csv-editor",
  ],
})
