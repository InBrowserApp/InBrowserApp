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
    "midi",
    "rhythm",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: [
    "online-piano",
    "metronome",
    "midi-player",
    "midi-to-wav-converter",
  ],
})
