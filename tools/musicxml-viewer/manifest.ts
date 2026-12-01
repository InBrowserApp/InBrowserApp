import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "musicxml",
    "mxl",
    "sheet music",
    "score viewer",
    "notation",
    "musicxml reader",
  ],
  relatedGroups: ["musicxml-notation"],
  relatedTools: ["musicxml-to-image-converter", "musicxml-to-midi-converter"],
})
