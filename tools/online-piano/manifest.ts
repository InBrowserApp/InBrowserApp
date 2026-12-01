import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "piano",
  tags: [
    "online piano",
    "virtual piano",
    "keyboard",
    "midi recorder",
    "sheet music",
    "musicxml",
    "electric piano",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: [
    "midi-to-sheet-music",
    "midi-player",
    "midi-monitor",
    "metronome",
  ],
})
