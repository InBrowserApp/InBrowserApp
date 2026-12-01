import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["gltf-conversion"],
  relatedTools: ["gltf-viewer", "glb-compressor"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["gltf", "glb", "3d model", "binary gltf", "textures", "convert"],
})
