import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "gauge",
  tags: [
    "audio speed",
    "slow down audio",
    "speed up audio",
    "playback speed",
    "change tempo",
    "preserve pitch",
    "time stretch",
    "mp3",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-file-player",
    "audio-trimmer-merger",
    "audio-converter",
  ],
})
