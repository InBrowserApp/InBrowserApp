import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["spreadsheet"],
  icon: "file-diff",
  relatedGroups: ["pcb-fabrication"],
  relatedTools: ["gerber-viewer", "compare-excel-csv"],
  tags: [
    "pcb",
    "pcba",
    "bom",
    "cpl",
    "pick and place",
    "centroid",
    "reference designator",
    "assembly",
    "kicad",
  ],
})
