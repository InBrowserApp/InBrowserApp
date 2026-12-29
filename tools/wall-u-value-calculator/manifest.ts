import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "layers",
  tags: [
    "wall U-value",
    "thermal transmittance",
    "thermal resistance",
    "R-value",
    "insulation thickness",
    "thermal conductivity",
    "building physics",
    "lambda",
  ],
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "wall-stud-calculator",
    "drywall-calculator",
    "air-conditioner-btu-calculator",
    "unit-converter",
  ],
})
