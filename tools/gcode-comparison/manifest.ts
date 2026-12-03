import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "file-diff",
  relatedGroups: ["stl-printing"],
  relatedTools: ["gcode-viewer", "3d-printing-cost-calculator"],
  tags: [
    "g-code",
    "gcode",
    "comparison",
    "slicer settings",
    "3d printing",
    "print time",
    "filament",
    "Cura",
    "PrusaSlicer",
    "OrcaSlicer",
    "Bambu Studio",
  ],
})
