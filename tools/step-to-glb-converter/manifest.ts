import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["gltf-conversion"],
  relatedTools: ["step-viewer", "gltf-viewer"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["step", "stp", "glb", "gltf", "step to glb", "cad", "mesh", "convert"],
})
