import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "columns-2",
  tags: [
    "image",
    "compare",
    "before-after",
    "overlay",
    "pixel diff",
    "screenshot",
  ],
  relatedGroups: ["image-inspection"],
  relatedTools: ["image-viewer", "image-histogram"],
})
