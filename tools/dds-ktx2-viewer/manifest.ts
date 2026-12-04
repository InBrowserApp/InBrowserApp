import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "dds",
    "ktx2",
    "texture",
    "viewer",
    "alpha channel",
    "basis universal",
  ],
  relatedGroups: ["image-inspection", "3d-model-viewing"],
  relatedTools: ["image-viewer", "gltf-viewer"],
})
