import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "scissors",
  tags: ["video", "trim", "cut", "clip", "mp4", "webm", "screen recording"],
  relatedGroups: ["video-editing", "video-track-extraction"],
  relatedTools: ["video-to-gif", "video-audio-extractor"],
})
