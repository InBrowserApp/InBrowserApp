import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "quilt sashing calculator",
    "cornerstones",
    "patchwork",
    "quilt blocks",
    "fabric yardage",
    "width of fabric",
    "WOF",
    "seam allowance",
  ],
  relatedTools: [
    "quilt-layout-designer",
    "quilt-border-calculator",
    "quilt-backing-calculator",
    "quilt-binding-calculator",
  ],
})
