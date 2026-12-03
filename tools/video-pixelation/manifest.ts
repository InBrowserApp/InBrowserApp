import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "layout-grid",
  tags: [
    "video",
    "mosaic",
    "pixelate",
    "privacy",
    "censor",
    "mask",
    "mp4",
    "keyframe",
    "moving object",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: ["image-redactor", "video-cropper", "video-trimmer"],
})
