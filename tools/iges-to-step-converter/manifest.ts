import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: [
    "iges to step",
    "iges",
    "igs",
    "step",
    "stp",
    "b-rep",
    "cad",
    "convert",
  ],
  relatedTools: ["iges-viewer", "step-viewer", "step-to-glb-converter"],
})
