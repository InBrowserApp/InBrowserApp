import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "gauge",
  tags: ["video", "speed", "slow", "fast", "playback", "tempo", "pitch", "mp4"],
  relatedGroups: ["video-editing"],
  relatedTools: ["video-trimmer", "video-audio-editor", "video-merger"],
})
