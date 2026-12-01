import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["gltf-conversion"],
  relatedTools: ["gltf-viewer", "gltf-to-glb-converter"],
  category: "3d-cad",
  icon: "archive",
  tags: [
    "glb",
    "gltf",
    "meshopt",
    "mesh compression",
    "texture compression",
    "webp",
    "3d model",
  ],
})
