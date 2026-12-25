import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["image"],
  icon: "film",
  tags: [
    "video to WebP",
    "MP4 to WebP",
    "animated WebP",
    "WebM to WebP",
    "looping animation",
    "clip",
    "trim",
  ],
  relatedGroups: ["animated-image-creation"],
  relatedTools: [
    "video-to-gif",
    "animated-webp-maker",
    "animated-image-to-mp4",
  ],
})
