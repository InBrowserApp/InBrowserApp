import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "box",
  relatedTools: [
    "volume-calculator",
    "area-calculator",
    "printable-3d-shape-nets",
    "unit-converter",
  ],
  tags: [
    "surface area calculator",
    "total surface area",
    "lateral surface area",
    "open top box",
    "rectangular prism",
    "cube",
    "cylinder",
    "cone",
    "sphere",
    "square pyramid",
    "slant height",
  ],
})
