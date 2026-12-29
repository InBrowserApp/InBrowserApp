import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["json"],
  icon: "users-round",
  tags: [
    "Instagram followers",
    "who doesn't follow me back",
    "following list",
    "mutual followers",
    "Instagram data export",
    "followers_1.json",
    "following.json",
    "Accounts Center",
  ],
  relatedTools: [
    "list-comparer",
    "json-to-csv-converter",
    "youtube-watch-history-to-csv",
    "spotify-listening-stats",
  ],
})
