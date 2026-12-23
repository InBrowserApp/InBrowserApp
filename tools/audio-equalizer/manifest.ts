import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "audio equalizer",
    "EQ",
    "bass booster",
    "treble",
    "speech clarity",
    "MP3",
    "WAV",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-loudness-normalizer",
    "audio-noise-reduction",
    "audio-trimmer-merger",
    "audio-converter",
  ],
})
