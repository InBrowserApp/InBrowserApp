import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  secondaryCategories: ["pdf"],
  relatedGroups: ["music-notation"],
  icon: "file-music",
  relatedTools: [
    "sheet-music-editor",
    "guitar-tab-editor",
    "rhythm-dictation",
    "graph-paper-generator",
  ],
  tags: [
    "staff paper generator",
    "printable staff paper",
    "blank sheet music",
    "manuscript paper",
    "music paper PDF",
    "piano grand staff",
    "blank guitar tab",
    "treble clef",
    "bass clef",
  ],
})
