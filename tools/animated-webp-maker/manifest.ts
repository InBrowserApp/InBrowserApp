import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: [
    "image",
    "animation",
    "frames",
    "maker",
    "offline",
    "webp",
    "animated-webp",
    "awebp",
  ],
  relatedGroups: ["animated-image-creation"],
  relatedTools: ["gif-maker", "apng-maker"],
})
