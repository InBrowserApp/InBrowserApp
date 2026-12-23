import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad", "science"],
  icon: "scale",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "density-calculator",
    "volume-calculator",
    "unit-converter",
    "concrete-calculator",
  ],
  tags: [
    "metal weight calculator",
    "steel plate",
    "round bar",
    "tube weight",
    "pipe weight",
    "aluminum",
    "rectangular tube",
    "sheet metal",
    "kg/m",
  ],
})
