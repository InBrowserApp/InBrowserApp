import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["audio", "video"],
  icon: "list-music",
  relatedTools: [
    "m3u-path-converter",
    "csv-editor",
    "csv-to-xlsx-converter",
    "text-encoding-converter",
  ],
  tags: [
    "M3U to CSV",
    "M3U8 to Excel",
    "IPTV channel list",
    "playlist export",
    "EXTINF",
    "tvg-id",
    "group-title",
    "music library",
  ],
})
