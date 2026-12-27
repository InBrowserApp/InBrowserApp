import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "half-square triangle calculator",
    "HST",
    "magic 8",
    "quilting",
    "patchwork",
    "cutting chart",
    "seam allowance",
    "trim size",
  ],
  relatedTools: [
    "quilt-layout-designer",
    "quilt-backing-calculator",
    "quilt-binding-calculator",
    "fraction-calculator",
  ],
})
