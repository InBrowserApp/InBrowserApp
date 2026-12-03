import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "box",
  tags: [
    "finger joint",
    "box maker",
    "laser cutting",
    "box template",
    "kerf",
    "svg",
    "dxf",
  ],
  relatedGroups: ["laser-cutting"],
  relatedTools: [
    "laser-cut-file-checker",
    "dxf-viewer",
    "tuck-end-box-dieline-generator",
  ],
})
