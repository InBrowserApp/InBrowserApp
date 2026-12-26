import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedTools: [
    "dds-ktx2-viewer",
    "image-brightness-contrast",
    "invert-image-colors",
    "image-resizer",
  ],
  tags: [
    "normal map generator",
    "height map",
    "bump map",
    "tangent space",
    "OpenGL",
    "DirectX",
    "Sobel",
    "3D texture",
    "PBR",
  ],
})
