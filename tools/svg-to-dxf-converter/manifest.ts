import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram", "image"],
  icon: "arrow-left-right",
  tags: [
    "svg",
    "dxf",
    "svg to dxf",
    "cad",
    "vector",
    "polyline",
    "laser cutting",
    "cnc",
  ],
  relatedGroups: ["cad-drawings", "svg-processing"],
  relatedTools: ["dxf-viewer", "dxf-to-svg-converter"],
})
