import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "zap",
  relatedGroups: ["photography-planning"],
  relatedTools: [
    "lighting-diagram-editor",
    "exposure-triangle-practice",
    "depth-of-field-simulator",
    "nd-filter-calculator",
  ],
  tags: [
    "flash guide number",
    "GN calculator",
    "flash distance",
    "manual flash power",
    "speedlight",
    "flash aperture",
    "ISO",
    "flash exposure",
  ],
})
