import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "moon",
  tags: [
    "astrophotography exposure calculator",
    "NPF rule",
    "500 rule",
    "Milky Way",
    "star trails",
    "shutter speed",
    "night sky",
    "pixel pitch",
    "untracked astrophotography",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: [
    "focal-length-simulator",
    "exposure-triangle-practice",
    "time-lapse-calculator",
  ],
})
