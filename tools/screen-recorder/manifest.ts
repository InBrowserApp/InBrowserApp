import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "video",
  tags: [
    "screen",
    "record",
    "recorder",
    "video",
    "capture",
    "screen-share",
    "microphone",
    "webm",
    "mp4",
  ],
  relatedGroups: ["video-recording"],
  relatedTools: ["video-trimmer", "video-to-gif"],
})
