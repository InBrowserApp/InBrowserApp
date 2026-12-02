import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "drum",
  tags: [
    "drum machine",
    "beat maker",
    "drum sequencer",
    "step sequencer",
    "drums",
    "drum notation",
    "drum sheet music",
    "midi",
    "rhythm",
  ],
  relatedGroups: ["music-practice", "music-notation"],
  relatedTools: [
    "sheet-music-editor",
    "metronome",
    "midi-player",
    "midi-to-wav-converter",
    "online-piano",
  ],
})
