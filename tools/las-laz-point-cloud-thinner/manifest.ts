import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["las-laz-viewer", "mesh-simplifier", "ply-viewer"],
  tags: [
    "las",
    "laz",
    "lidar",
    "point cloud",
    "downsample",
    "decimate",
    "voxel",
  ],
})
