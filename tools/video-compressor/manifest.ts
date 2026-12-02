import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "minimize-2",
  tags: [
    "video",
    "compress",
    "target file size",
    "smaller",
    "mb",
    "mp4",
    "mov",
    "webm",
    "mkv",
    "avi",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: ["video-trimmer", "media-info-viewer"],
})
