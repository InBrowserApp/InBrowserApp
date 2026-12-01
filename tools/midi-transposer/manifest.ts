import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "piano",
  tags: [
    "midi",
    "transpose",
    "transposer",
    "semitones",
    "key change",
    "tempo",
    "bpm",
    "speed",
    "pitch",
  ],
  relatedGroups: ["midi-playback"],
  relatedTools: ["midi-player", "midi-to-sheet-music"],
})
