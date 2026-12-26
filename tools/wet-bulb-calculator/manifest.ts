import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  relatedTools: [
    "dew-point-calculator",
    "heat-index-calculator",
    "air-changes-per-hour-calculator",
    "unit-converter",
  ],
  tags: [
    "wet bulb calculator",
    "wet-bulb temperature",
    "dry bulb",
    "relative humidity",
    "wet bulb depression",
    "psychrometric calculator",
    "humidity ratio",
    "moist air enthalpy",
    "evaporative cooling",
    "HVAC",
  ],
})
