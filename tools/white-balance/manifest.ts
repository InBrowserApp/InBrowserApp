import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "palette",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-brightness-contrast",
    "image-histogram",
    "image-color-replacer",
    "image-sharpener",
  ],
  tags: [
    "white balance",
    "color temperature",
    "photo color correction",
    "tint",
    "warmth",
    "remove color cast",
    "gray point",
  ],
})
