import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["gltf-to-glb-converter", "glb-compressor"],
  category: "3d-cad",
  icon: "box",
  tags: [
    "glb",
    "gltf",
    "3d",
    "model",
    "khronos",
    "textures",
    "animation",
    "viewer",
  ],
})
