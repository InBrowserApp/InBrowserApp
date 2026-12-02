import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "crop",
  tags: [
    "video",
    "crop",
    "rotate",
    "frame",
    "aspect ratio",
    "mp4",
    "portrait",
    "landscape",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: ["video-trimmer", "image-cropper", "video-merger"],
})
