import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "activity",
  tags: [
    "ltspice",
    "raw",
    "spice",
    "waveform",
    "simulation",
    "csv",
    "transient",
    "voltage",
    "current",
  ],
  relatedGroups: ["frequency-analysis"],
  relatedTools: ["touchstone-viewer", "timing-diagram-editor"],
})
