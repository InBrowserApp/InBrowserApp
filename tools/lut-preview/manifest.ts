import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "split",
  tags: [
    "lut",
    "cube lut",
    "3d lut",
    "color grading",
    "before and after",
    "photo color",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: ["image-histogram", "exposure-triangle-practice"],
})
