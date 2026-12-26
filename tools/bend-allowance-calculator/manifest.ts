import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["science"],
  icon: "radius",
  tags: [
    "bend allowance calculator",
    "bend deduction",
    "sheet metal",
    "K-factor",
    "outside setback",
    "press brake",
    "flat pattern",
    "blank length",
  ],
  relatedTools: [
    "metal-weight-calculator",
    "linear-cut-list-optimizer",
    "cad-measurement",
    "cone-template-generator",
  ],
})
