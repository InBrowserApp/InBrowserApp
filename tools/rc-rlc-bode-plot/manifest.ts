import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "activity",
  tags: [
    "Bode plot",
    "frequency response",
    "RC filter",
    "RLC filter",
    "cutoff frequency",
    "resonant frequency",
    "quality factor",
  ],
  relatedGroups: ["electronics-design"],
})
