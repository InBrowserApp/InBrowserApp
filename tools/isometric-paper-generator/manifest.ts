import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["math", "diagram"],
  icon: "box",
  relatedTools: [
    "graph-paper-generator",
    "printable-3d-shape-nets",
    "printable-protractor",
    "printer-test-page-generator",
  ],
  tags: [
    "isometric graph paper",
    "isometric dot paper",
    "triangular grid",
    "equilateral triangle paper",
    "30 degree grid",
    "3D sketches",
    "printable PDF",
  ],
})
