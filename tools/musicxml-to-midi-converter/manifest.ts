import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "musicxml",
    "mxl",
    "musicxml to midi",
    "sheet music",
    "midi converter",
  ],
  relatedGroups: ["musicxml-notation"],
  relatedTools: ["midi-to-musicxml-converter", "musicxml-viewer"],
})
