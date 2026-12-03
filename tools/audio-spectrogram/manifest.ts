import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "chart-no-axes-column-increasing",
  tags: [
    "audio",
    "spectrogram",
    "time-frequency",
    "fft",
    "noise",
    "hum",
    "whistle",
    "dbfs",
  ],
  relatedGroups: ["audio-cleanup"],
  relatedTools: ["audio-spectrum-analyzer", "audio-noise-reduction"],
})
