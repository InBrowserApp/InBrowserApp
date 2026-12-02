import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-conversion"],
  relatedTools: ["ply-viewer", "stl-viewer", "obj-viewer"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: [
    "ply",
    "stl",
    "obj",
    "ply to stl",
    "ply to obj",
    "mesh",
    "point cloud",
    "convert",
  ],
})
