import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "scale",
  relatedGroups: ["stl-printing"],
  relatedTools: [
    "3d-printing-cost-calculator",
    "gcode-viewer",
    "density-calculator",
  ],
  tags: [
    "3D printing",
    "remaining filament",
    "spool weight",
    "empty spool tare",
    "filament length",
    "grams to meters",
    "PLA",
    "PETG",
    "FDM",
  ],
})
