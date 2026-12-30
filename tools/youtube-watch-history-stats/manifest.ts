import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["web"],
  icon: "chart-bar",
  tags: [
    "YouTube watch history analyzer",
    "Google Takeout",
    "YouTube Wrapped",
    "YouTube recap",
    "most watched channels",
    "repeat views",
    "watch-history.json",
    "watch-history.html",
  ],
  relatedTools: [
    "youtube-watch-history-to-csv",
    "netflix-viewing-stats",
    "spotify-listening-stats",
    "letterboxd-stats",
  ],
})
