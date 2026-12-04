import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "cpu",
  tags: [
    "kicad",
    "kicad_pcb",
    "kicad_sch",
    "pcb",
    "circuit board",
    "schematic",
    "ecad",
    "copper layers",
  ],
  relatedGroups: ["pcb-fabrication"],
  relatedTools: ["gerber-viewer"],
})
