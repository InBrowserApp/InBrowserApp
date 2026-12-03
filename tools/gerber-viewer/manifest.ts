import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "layers",
  tags: [
    "gerber",
    "excellon",
    "pcb",
    "gbr",
    "drill",
    "copper",
    "solder mask",
    "board outline",
    "fabrication",
  ],
  relatedGroups: ["pcb-fabrication"],
})
