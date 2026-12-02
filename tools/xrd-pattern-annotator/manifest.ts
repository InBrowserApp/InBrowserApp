import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "activity",
  relatedGroups: ["chemistry"],
  relatedTools: ["crystal-unit-cell-viewer", "csv-editor"],
  tags: [
    "XRD",
    "X-ray diffraction",
    "powder diffraction",
    "peak annotation",
    "intensity",
    "2theta",
    "XY",
    "XYE",
    "CSV",
  ],
})
