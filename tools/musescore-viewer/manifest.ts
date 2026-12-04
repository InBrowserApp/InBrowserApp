import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "musescore",
    "mscz",
    "mscx",
    "sheet music",
    "notation",
    "score",
    "parts",
  ],
  relatedGroups: ["musicxml-notation"],
  relatedTools: ["musicxml-viewer", "midi-player"],
})
