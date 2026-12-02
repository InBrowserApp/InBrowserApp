import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "layers",
  tags: ["video", "watermark", "logo", "overlay", "branding", "mp4"],
  relatedGroups: ["video-editing"],
  relatedTools: ["image-watermark", "video-pixelation", "video-cropper"],
})
