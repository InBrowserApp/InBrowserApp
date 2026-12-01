import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["3d-printing-cost-calculator", "stl-viewer"],
  category: "3d-cad",
  icon: "route",
  tags: [
    "gcode",
    "g-code",
    "bgcode",
    "3d printing",
    "toolpath",
    "slicer",
    "viewer",
  ],
})
