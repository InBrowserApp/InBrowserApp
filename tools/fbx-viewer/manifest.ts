import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "box",
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["gltf-viewer", "obj-viewer"],
  tags: ["fbx", "autodesk", "3d", "model", "textures", "animation", "viewer"],
})
