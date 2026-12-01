import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "audio",
    "microphone",
    "speaker",
    "headphone",
    "stereo",
    "sound",
    "test",
  ],
  relatedGroups: ["audio-recording"],
  relatedTools: ["audio-recorder", "chromatic-tuner"],
})
