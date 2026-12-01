import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-to-svg-converter", "dxf-to-pdf-converter"],
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "ruler",
  tags: [
    "dxf",
    "autocad",
    "cad",
    "drawing",
    "layers",
    "model space",
    "2d",
    "viewer",
  ],
})
