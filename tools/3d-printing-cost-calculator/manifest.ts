import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["gcode-viewer", "stl-viewer"],
  category: "3d-cad",
  icon: "calculator",
  tags: [
    "3d printing",
    "filament",
    "fdm",
    "spool",
    "electricity",
    "print cost",
    "calculator",
  ],
})
