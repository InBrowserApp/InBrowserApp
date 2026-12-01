import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "musicxml",
    "mxl",
    "transpose",
    "sheet music",
    "key signature",
    "semitones",
  ],
  relatedGroups: ["musicxml-notation"],
  relatedTools: [
    "musicxml-viewer",
    "midi-transposer",
    "musicxml-to-midi-converter",
  ],
})
