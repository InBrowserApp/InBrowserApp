import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["music"],
  icon: "audio-lines",
  relatedTools: [
    "bpm-to-ms-calculator",
    "audio-file-size-calculator",
    "audio-trimmer-merger",
  ],
  tags: [
    "samples to milliseconds",
    "ms to samples",
    "audio buffer size",
    "sample rate",
    "audio latency calculator",
    "plugin delay",
    "sample frames",
    "DAW",
  ],
})
