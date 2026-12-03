import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["diagram"],
  relatedTools: [
    "ray-optics-simulator",
    "plot-digitizer",
    "svg-to-image-converter",
  ],
  icon: "drafting-compass",
  tags: ["geometry", "math", "sketchpad", "compass", "construction"],
})
