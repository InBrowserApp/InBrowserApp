import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layers",
  tags: [
    "photography",
    "depth of field",
    "focus",
    "aperture",
    "circle of confusion",
    "hyperfocal",
  ],
  relatedGroups: ["photography-planning"],
})
