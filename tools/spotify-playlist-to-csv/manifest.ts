import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["spreadsheet", "json"],
  icon: "list-music",
  tags: [
    "Spotify playlist to CSV",
    "export Spotify playlists",
    "Spotify Account Data",
    "Playlist1.json",
    "playlist backup",
    "Excel",
  ],
  relatedTools: [
    "spotify-history-to-csv",
    "itunes-xml-to-csv",
    "csv-editor",
    "csv-to-xlsx-converter",
  ],
})
