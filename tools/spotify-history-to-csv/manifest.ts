import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["spreadsheet", "json"],
  icon: "list-music",
  tags: [
    "Spotify history to CSV",
    "Spotify streaming history",
    "extended streaming history",
    "StreamingHistory",
    "endsong",
    "listening data",
    "podcasts",
    "JSON",
    "Excel",
  ],
  relatedTools: [
    "spotify-listening-stats",
    "csv-editor",
    "csv-to-xlsx-converter",
    "json-to-csv-converter",
  ],
})
