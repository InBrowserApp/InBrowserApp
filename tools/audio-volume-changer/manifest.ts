import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "volume-2",
  tags: [
    "audio volume changer",
    "volume booster",
    "increase audio volume",
    "reduce volume",
    "amplify audio",
    "gain",
    "MP3",
    "WAV",
    "dB",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-loudness-normalizer",
    "audio-equalizer",
    "audio-trimmer-merger",
    "audio-converter",
  ],
})
