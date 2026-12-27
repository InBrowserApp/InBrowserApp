import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["json"],
  icon: "headphones",
  tags: [
    "Spotify stats",
    "Spotify listening history",
    "Spotify streaming history",
    "extended streaming history",
    "Spotify Wrapped",
    "Spotify minutes",
    "most played songs",
    "top artists",
  ],
  relatedTools: [
    "m3u-to-csv-converter",
    "json-to-csv-converter",
    "goodreads-reading-stats",
  ],
})
