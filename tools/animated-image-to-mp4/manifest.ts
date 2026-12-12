import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["image"],
  icon: "film",
  tags: [
    "gif to mp4",
    "animated webp to mp4",
    "apng to mp4",
    "gif to video",
    "animation",
    "h264",
    "transparent background",
    "loop",
  ],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: ["video-to-gif", "animation-frame-extractor", "video-trimmer"],
})
