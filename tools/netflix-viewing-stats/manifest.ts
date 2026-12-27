import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["spreadsheet"],
  icon: "film",
  relatedTools: [
    "spotify-listening-stats",
    "goodreads-reading-stats",
    "csv-editor",
    "date-format-converter",
  ],
  tags: [
    "Netflix viewing history",
    "Netflix statistics",
    "Netflix watch history",
    "Netflix Wrapped",
    "NetflixViewingHistory.csv",
    "viewing streak",
    "Netflix year in review",
  ],
})
