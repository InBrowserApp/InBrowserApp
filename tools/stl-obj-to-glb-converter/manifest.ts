import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: [
    "stl to glb",
    "obj to glb",
    "stl",
    "obj",
    "glb",
    "gltf",
    "mtl",
    "texture",
    "convert",
  ],
  relatedGroups: ["gltf-conversion"],
  relatedTools: [
    "gltf-viewer",
    "obj-viewer",
    "stl-viewer",
    "gltf-to-glb-converter",
  ],
})
