import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "archive",
  tags: [
    "glb to gltf",
    "glb",
    "gltf",
    "textures",
    "extract",
    "binary gltf",
    "convert",
  ],
  relatedGroups: ["gltf-conversion"],
  relatedTools: [
    "gltf-to-glb-converter",
    "gltf-viewer",
    "stl-obj-to-glb-converter",
  ],
})
