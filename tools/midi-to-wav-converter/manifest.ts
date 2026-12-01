import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  secondaryCategories: ["audio"],
  icon: "audio-lines",
  tags: [
    "midi",
    "wav",
    "soundfont",
    "gm",
    "audio",
    "synthesizer",
    "midi to audio",
  ],
  relatedGroups: ["midi-playback"],
  relatedTools: ["midi-player", "midi-transposer"],
})
