import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["diagram"],
  icon: "camera",
  tags: [
    "photography",
    "lighting",
    "lighting diagram",
    "studio",
    "three-point lighting",
    "portrait",
  ],
  relatedGroups: ["photography-planning"],
})
