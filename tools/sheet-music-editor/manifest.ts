import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "sheet music",
    "music notation",
    "staff",
    "melody",
    "treble clef",
    "bass clef",
    "ABC",
    "score",
  ],
  relatedGroups: ["music-notation", "abc-notation"],
  relatedTools: [
    "abc-notation-previewer",
    "abc-notation-to-midi-converter",
    "guitar-tab-editor",
  ],
})
