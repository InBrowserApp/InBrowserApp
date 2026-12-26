import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  relatedTools: [
    "tank-volume-calculator",
    "water-hardness-converter",
    "unit-converter",
    "solution-concentration-calculator",
  ],
  tags: [
    "aquarium water change calculator",
    "fish tank",
    "partial water changes",
    "nitrate dilution",
    "replacement water",
    "freshwater aquarium",
    "reef tank",
    "gallons",
  ],
})
