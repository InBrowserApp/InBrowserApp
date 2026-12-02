import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "camera",
  tags: [
    "photography",
    "focal length",
    "field of view",
    "angle of view",
    "lens",
    "crop factor",
    "sensor",
  ],
  relatedGroups: ["photography-planning"],
})
