import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "camera",
  relatedGroups: ["photography-planning"],
  relatedTools: [
    "exposure-triangle-practice",
    "nd-filter-calculator",
    "depth-of-field-simulator",
  ],
  tags: [
    "equivalent exposure",
    "exposure value",
    "EV100",
    "exposure triangle",
    "shutter speed",
    "aperture",
    "f-stop",
    "ISO",
    "photography",
  ],
})
