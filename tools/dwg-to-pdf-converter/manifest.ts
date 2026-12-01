import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dwg-viewer", "dwg-to-dxf-converter", "dxf-to-pdf-converter"],
  category: "3d-cad",
  secondaryCategories: ["diagram", "pdf"],
  icon: "printer",
  tags: [
    "dwg",
    "pdf",
    "dwg to pdf",
    "autocad",
    "cad",
    "plot",
    "drawing",
    "vector",
  ],
})
