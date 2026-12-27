import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["3d-cad"],
  icon: "grid-3x3",
  tags: [
    "seamless texture maker",
    "tileable image",
    "repeating pattern",
    "texture checker",
    "seamless background",
    "edge blending",
    "3D texture",
  ],
  relatedTools: [
    "normal-map-generator",
    "image-cropper",
    "image-resizer",
    "css-background-pattern-generator",
  ],
})
