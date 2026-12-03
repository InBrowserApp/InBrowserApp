import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["las-laz-point-cloud-thinner", "ply-viewer"],
  tags: ["las", "laz", "lidar", "point cloud", "3d scan", "viewer"],
})
