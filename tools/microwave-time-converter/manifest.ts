import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["time"],
  icon: "microwave",
  relatedGroups: ["time-calculations"],
  tags: [
    "microwave time converter",
    "microwave wattage calculator",
    "cooking time",
    "microwave conversion chart",
    "800W to 1000W",
    "microwave power",
  ],
  relatedTools: [
    "oven-temperature-converter",
    "timer",
    "recipe-scaler",
    "watts-to-amps-calculator",
  ],
})
