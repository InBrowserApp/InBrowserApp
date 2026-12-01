import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "columns-2",
  tags: [
    "dxf",
    "compare",
    "drawing comparison",
    "cad",
    "revisions",
    "overlay",
    "diff",
  ],
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-viewer", "dwg-to-dxf-converter"],
})
