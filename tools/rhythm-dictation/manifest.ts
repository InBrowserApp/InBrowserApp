import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "ear",
  tags: [
    "rhythm dictation",
    "ear training",
    "eighth notes",
    "rhythm practice",
    "counting",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: ["metronome", "drum-machine", "sheet-music-editor"],
})
