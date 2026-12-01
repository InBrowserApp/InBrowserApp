import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dwg-to-dxf-converter", "dxf-viewer"],
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "ruler",
  tags: [
    "dwg",
    "autocad",
    "cad",
    "drawing",
    "layers",
    "model space",
    "2d",
    "viewer",
  ],
})
