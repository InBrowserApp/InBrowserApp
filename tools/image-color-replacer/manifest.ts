import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "palette",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "color-picker",
    "image-background-remover",
    "transparent-image-trimmer",
    "image-brightness-contrast",
  ],
  tags: [
    "replace color in image",
    "image color replacer",
    "change PNG color",
    "make a color transparent",
    "replace background color",
    "recolor logo",
    "color tolerance",
    "color key",
  ],
})
