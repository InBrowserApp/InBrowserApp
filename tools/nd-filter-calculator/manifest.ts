import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "camera",
  tags: [
    "ND filter calculator",
    "neutral density",
    "long exposure",
    "shutter speed",
    "ND1000",
    "ND64",
    "optical density",
    "stops",
    "photography",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: [
    "exposure-triangle-practice",
    "time-lapse-calculator",
    "timer",
  ],
})
