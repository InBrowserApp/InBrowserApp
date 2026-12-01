import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "arrow-left-right",
  tags: [
    "midi",
    "musicxml",
    "midi to sheet music",
    "notation",
    "quantization",
    "score",
    "midi converter",
  ],
  relatedGroups: ["musicxml-notation", "midi-notation"],
  relatedTools: ["musicxml-to-midi-converter", "midi-to-sheet-music"],
})
