import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layers",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "area-calculator",
    "concrete-calculator",
    "density-calculator",
    "unit-converter",
  ],
  tags: [
    "gravel calculator",
    "crushed stone",
    "driveway",
    "aggregate",
    "cubic yards to tons",
    "bulk density",
    "gravel cost",
  ],
})
