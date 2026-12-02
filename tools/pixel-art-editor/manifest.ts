import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: [
    "pixel art",
    "sprite",
    "animation",
    "frame-by-frame",
    "sprite sheet",
    "gif",
    "apng",
  ],
  relatedGroups: ["animated-image-creation"],
  relatedTools: [
    "sprite-sheet-tool",
    "animation-frame-extractor",
    "apng-maker",
  ],
})
