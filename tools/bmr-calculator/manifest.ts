import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "activity",
  relatedTools: [
    "bmi-calculator",
    "heart-rate-zone-calculator",
    "running-pace-calculator",
    "unit-converter",
  ],
  tags: [
    "BMR calculator",
    "TDEE calculator",
    "resting metabolic rate",
    "basal metabolic rate",
    "Mifflin St Jeor",
    "daily energy expenditure",
    "activity factor",
    "calories burned",
  ],
})
