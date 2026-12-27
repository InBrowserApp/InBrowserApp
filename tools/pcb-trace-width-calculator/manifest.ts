import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  tags: [
    "PCB trace width calculator",
    "PCB track width",
    "trace current capacity",
    "IPC-2221",
    "copper thickness",
    "outer layer",
    "inner layer",
    "temperature rise",
    "mil to mm",
  ],
  relatedGroups: ["pcb-fabrication", "analog-circuits"],
  relatedTools: [
    "gerber-viewer",
    "ohms-law-calculator",
    "dc-voltage-drop-calculator",
    "awg-wire-size-converter",
  ],
})
