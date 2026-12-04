import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "activity",
  tags: [
    "bvh",
    "biovision hierarchy",
    "motion capture",
    "mocap",
    "skeleton",
    "animation",
    "viewer",
  ],
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["gltf-viewer"],
})
