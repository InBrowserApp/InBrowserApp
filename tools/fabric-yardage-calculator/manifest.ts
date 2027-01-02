import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "fabric yardage calculator",
    "fabric length",
    "sewing",
    "rectangular cuts",
    "width of fabric",
    "shrinkage",
    "cutting layout",
  ],
  relatedTools: [
    "quilt-backing-calculator",
    "curtain-fabric-calculator",
    "cut-list-optimizer",
    "tablecloth-size-calculator",
  ],
})
