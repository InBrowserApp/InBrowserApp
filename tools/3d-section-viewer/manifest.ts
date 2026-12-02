import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["step-viewer", "mesh-inspector", "stl-cut-and-scale"],
  category: "3d-cad",
  icon: "scan-line",
  tags: [
    "3d",
    "model",
    "section",
    "cross section",
    "clipping plane",
    "stl",
    "obj",
    "step",
  ],
})
