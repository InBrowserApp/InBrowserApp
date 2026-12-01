import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["obj-to-stl-converter", "mesh-inspector"],
  category: "3d-cad",
  icon: "box",
  tags: [
    "obj",
    "wavefront",
    "3d",
    "mesh",
    "materials",
    "mtl",
    "textures",
    "viewer",
  ],
})
