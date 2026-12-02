import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "camera",
  tags: [
    "photography",
    "exposure triangle",
    "light meter",
    "camera settings",
    "aperture",
    "shutter speed",
    "iso",
  ],
  relatedGroups: ["photography-planning"],
})
