import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "quilt backing calculator",
    "backing yardage",
    "patchwork",
    "fabric panels",
    "width of fabric",
    "WOF",
    "seam allowance",
    "wide back",
  ],
  relatedTools: [
    "quilt-layout-designer",
    "quilt-binding-calculator",
    "curtain-fabric-calculator",
    "feet-and-inches-calculator",
  ],
})
