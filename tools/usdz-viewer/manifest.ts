import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "box",
  tags: [
    "usdz",
    "usd",
    "universal scene description",
    "ar quick look",
    "3d model",
    "textures",
    "viewer",
  ],
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["gltf-viewer"],
})
