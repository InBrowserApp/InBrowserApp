import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "3d-cad",
  icon: "cog",
  relatedGroups: ["stl-printing"],
  relatedTools: [
    "3d-printing-flow-rate-calculator",
    "remaining-filament-calculator",
    "gcode-viewer",
  ],
  tags: [
    "extruder calibration",
    "E-steps calculator",
    "esteps per mm",
    "Klipper rotation distance",
    "Marlin M92",
    "3D printer",
    "extrusion calibration",
    "filament feed",
  ],
})
