import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["image"],
  icon: "route",
  relatedGroups: ["svg-processing", "css-effects"],
  relatedTools: ["svg-viewer", "svg-optimizer", "css-animation-generator"],
  tags: [
    "SVG path length",
    "SVG path visualizer",
    "path data",
    "getTotalLength",
    "getPointAtLength",
    "stroke-dasharray",
    "stroke-dashoffset",
    "bounding box",
    "Bézier curve",
  ],
})
