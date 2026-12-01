import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "split",
  tags: [
    "audio",
    "stereo",
    "mono",
    "split",
    "channel",
    "left",
    "right",
    "wav",
    "mp3",
  ],
  relatedGroups: ["audio-channels"],
  relatedTools: ["stereo-to-mono", "audio-trimmer-merger"],
})
