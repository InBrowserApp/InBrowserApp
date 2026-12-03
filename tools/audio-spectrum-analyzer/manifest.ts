import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "audio",
    "spectrum",
    "frequency",
    "fft",
    "sound",
    "analyzer",
    "hz",
    "dbfs",
  ],
  relatedGroups: ["audio-cleanup"],
  relatedTools: [
    "audio-spectrogram",
    "audio-noise-reduction",
    "audio-loudness-normalizer",
  ],
})
