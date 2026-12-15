import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["video", "audio"],
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "time-adder",
    "video-speed-changer",
    "audio-speed-changer",
    "timer",
  ],
  icon: "fast-forward",
  tags: [
    "playback speed",
    "video duration",
    "watch time",
    "audiobook speed",
    "podcast",
    "listening time",
    "time saved",
    "1.5x",
    "2x",
  ],
})
