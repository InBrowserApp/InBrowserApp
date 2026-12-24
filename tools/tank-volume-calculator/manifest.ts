import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "droplets",
  tags: [
    "tank volume calculator",
    "horizontal cylinder",
    "tank capacity",
    "liquid level",
    "partial fill",
    "storage tank",
    "water tank",
    "gallons",
    "liters",
  ],
  relatedTools: [
    "volume-calculator",
    "unit-converter",
    "circle-calculator",
    "density-calculator",
  ],
})
