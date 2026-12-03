import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "scissors",
  tags: [
    "laser cutting",
    "dxf",
    "svg",
    "file checker",
    "cut length",
    "open contour",
    "duplicate lines",
    "fabrication",
  ],
  relatedGroups: ["laser-cutting"],
  relatedTools: ["dxf-viewer", "svg-viewer", "svg-to-dxf-converter"],
})
