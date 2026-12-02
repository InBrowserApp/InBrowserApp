import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dwg-viewer", "dxf-to-svg-converter", "dwg-to-pdf-converter"],
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "arrow-left-right",
  tags: [
    "dwg",
    "svg",
    "autocad",
    "cad",
    "vector",
    "drawing",
    "layers",
    "convert",
  ],
})
