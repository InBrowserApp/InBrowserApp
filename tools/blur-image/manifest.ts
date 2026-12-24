import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "droplets",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-redactor",
    "image-sharpener",
    "image-resizer",
    "image-brightness-contrast",
  ],
  tags: [
    "blur image",
    "blur photo",
    "blur picture",
    "box blur",
    "soften photo",
    "blur radius",
    "blurred background",
  ],
})
