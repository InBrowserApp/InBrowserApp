import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-conversion"],
  relatedTools: ["step-viewer", "obj-viewer", "step-to-glb-converter"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: [
    "step",
    "stp",
    "obj",
    "wavefront",
    "cad",
    "mesh",
    "assembly",
    "converter",
  ],
})
