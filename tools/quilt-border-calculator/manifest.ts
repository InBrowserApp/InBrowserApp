import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "quilt border calculator",
    "border strips",
    "patchwork",
    "fabric yardage",
    "width of fabric",
    "WOF",
    "seam allowance",
    "square corners",
  ],
  relatedTools: [
    "quilt-layout-designer",
    "quilt-backing-calculator",
    "quilt-binding-calculator",
    "half-square-triangle-calculator",
  ],
})
