import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  secondaryCategories: ["pdf"],
  icon: "piano",
  tags: [
    "midi",
    "sheet music",
    "midi to sheet music",
    "midi to pdf",
    "musicxml",
    "notation",
    "quantization",
    "print score",
  ],
  relatedGroups: ["midi-notation"],
  relatedTools: ["midi-to-musicxml-converter", "midi-player"],
})
