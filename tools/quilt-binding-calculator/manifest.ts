import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scissors",
  tags: [
    "quilt binding calculator",
    "patchwork",
    "fabric yardage",
    "binding strips",
    "width of fabric",
    "WOF",
    "diagonal joins",
  ],
  relatedTools: [
    "quilt-layout-designer",
    "curtain-fabric-calculator",
    "cross-stitch-fabric-calculator",
    "feet-and-inches-calculator",
  ],
})
