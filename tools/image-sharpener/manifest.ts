import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "sparkles",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-brightness-contrast",
    "image-resizer",
    "image-histogram",
    "ai-image-upscaler",
  ],
  tags: [
    "sharpen image",
    "photo sharpener",
    "unsharp mask",
    "enhance edges",
    "sharpen text",
    "image clarity",
  ],
})
