import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "scale",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "volume-calculator",
    "unit-converter",
    "solution-concentration-calculator",
  ],
  tags: [
    "density calculator",
    "mass density",
    "density formula",
    "mass",
    "volume",
    "g/cm³",
    "kg/m³",
    "bulk density",
    "water displacement",
    "physics",
  ],
})
