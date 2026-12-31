import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["audio", "music"],
  icon: "list-music",
  relatedTools: [
    "m3u-to-csv-converter",
    "spotify-history-to-csv",
    "csv-editor",
    "csv-to-xlsx-converter",
  ],
  tags: [
    "iTunes Library XML",
    "Apple Music playlist",
    "XML to CSV",
    "iTunes to Excel",
    "playlist export",
    "track metadata",
    "play count",
    "Library.xml",
  ],
})
