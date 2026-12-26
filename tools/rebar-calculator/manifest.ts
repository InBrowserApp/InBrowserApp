import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "grid-3x3",
  tags: [
    "rebar calculator",
    "reinforcement grid",
    "concrete slab",
    "rebar spacing",
    "bar count",
    "reinforcing steel",
    "cut lengths",
  ],
  relatedTools: [
    "concrete-calculator",
    "linear-cut-list-optimizer",
    "metal-weight-calculator",
    "unit-converter",
  ],
})
