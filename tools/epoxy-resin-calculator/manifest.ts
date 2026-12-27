import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "paint-bucket",
  tags: [
    "epoxy calculator",
    "resin calculator",
    "resin and hardener",
    "epoxy mix ratio",
    "casting volume",
    "resin mold",
    "tabletop coating",
    "two part epoxy",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["volume-calculator", "ratio-calculator", "unit-converter"],
})
