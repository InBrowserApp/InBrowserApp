import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "cog",
  relatedGroups: ["stl-printing"],
  relatedTools: [
    "extruder-calibration-calculator",
    "3d-printing-flow-rate-calculator",
    "gear-ratio-calculator",
  ],
  tags: [
    "steps per mm calculator",
    "stepper motor",
    "microstepping",
    "belt pitch",
    "pulley teeth",
    "lead screw",
    "Klipper rotation_distance",
    "Marlin",
    "GRBL",
    "CNC",
  ],
})
