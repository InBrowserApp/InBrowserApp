import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "activity",
  tags: [
    "audio",
    "pitch",
    "recording",
    "pitch contour",
    "fundamental frequency",
    "voice",
    "f0",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: [
    "chromatic-tuner",
    "audio-recorder",
    "audio-spectrum-analyzer",
  ],
})
