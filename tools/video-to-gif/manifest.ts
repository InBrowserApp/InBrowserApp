import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["image"],
  icon: "film",
  tags: ["video", "gif", "animation", "convert", "mp4", "webm", "clip", "trim"],
  relatedGroups: ["animated-image-creation"],
  relatedTools: ["animated-image-to-mp4", "gif-maker", "video-trimmer"],
})
