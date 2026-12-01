import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["pdf", "diagram"],
  icon: "scan-line",
  tags: [
    "floor-plan",
    "scale",
    "calibrate",
    "distance",
    "area",
    "perimeter",
    "pdf",
  ],
  relatedGroups: ["cad-drawings"],
  relatedTools: ["cad-measurement", "dxf-viewer", "dwg-to-pdf-converter"],
})
