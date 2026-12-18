import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["music"],
  icon: "music",
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-speed-changer",
    "audio-pitch-analyzer",
    "midi-transposer",
    "audio-trimmer-merger",
  ],
  tags: [
    "audio pitch changer",
    "pitch shifter",
    "transpose song",
    "change key",
    "lower pitch",
    "semitones",
    "backing track",
    "karaoke",
    "mp3",
    "wav",
  ],
})
