import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image-up",
  tags: [
    "ai",
    "upscale",
    "super-resolution",
    "enlarge",
    "increase image resolution",
    "photo",
    "realesrgan",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-resizer", "image-comparator"],
})
