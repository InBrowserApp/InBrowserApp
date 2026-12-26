import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["math"],
  icon: "radius",
  tags: [
    "bolt circle calculator",
    "PCD",
    "pitch circle diameter",
    "bolt hole pattern",
    "hole coordinates",
    "flange",
    "CNC",
    "bolt circle layout",
    "DXF",
  ],
  relatedTools: [
    "dxf-viewer",
    "cad-measurement",
    "circle-calculator",
    "unit-converter",
  ],
})
