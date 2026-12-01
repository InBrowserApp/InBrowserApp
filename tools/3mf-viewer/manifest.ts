import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["3mf-to-stl-converter", "stl-viewer"],
  category: "3d-cad",
  icon: "box",
  tags: [
    "3mf",
    "3d manufacturing format",
    "3d printing",
    "model",
    "mesh",
    "viewer",
  ],
})
