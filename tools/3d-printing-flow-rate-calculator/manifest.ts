import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "gauge",
  relatedGroups: ["stl-printing"],
  relatedTools: [
    "gcode-viewer",
    "remaining-filament-calculator",
    "3d-printing-cost-calculator",
  ],
  tags: [
    "3D printing flow rate calculator",
    "volumetric flow rate",
    "maximum volumetric speed",
    "hotend",
    "layer height",
    "extrusion width",
    "FDM",
    "mm³/s",
    "print speed",
  ],
})
