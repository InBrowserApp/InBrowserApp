import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-viewer", "dwg-to-dxf-converter"],
  category: "3d-cad",
  secondaryCategories: ["diagram", "pdf"],
  icon: "arrow-left-right",
  tags: [
    "dxf",
    "pdf",
    "dxf to pdf",
    "cad",
    "print",
    "plot",
    "drawing",
    "vector",
  ],
})
