import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["geometry-construction"],
  relatedTools: [
    "svg-to-pdf-converter",
    "svg-viewer",
    "svg-optimizer",
    "svg-to-image-converter",
  ],
  icon: "drafting-compass",
  tags: ["geometry", "math", "sketchpad", "compass", "construction"],
})
