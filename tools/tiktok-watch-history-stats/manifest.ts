import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["web"],
  icon: "chart-bar",
  tags: [
    "TikTok watch history analyzer",
    "TikTok Wrapped",
    "TikTok data export",
    "TikTok recap",
    "most watched TikToks",
    "video browsing history",
    "user_data_tiktok.json",
  ],
  relatedTools: [
    "youtube-watch-history-stats",
    "netflix-viewing-stats",
    "spotify-listening-stats",
    "instagram-followers-checker",
  ],
})
