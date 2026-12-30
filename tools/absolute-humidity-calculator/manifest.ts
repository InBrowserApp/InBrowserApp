import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "absolute humidity calculator",
    "relative to absolute humidity",
    "water vapor density",
    "grams per cubic meter",
    "vapor pressure",
    "room humidity",
    "humidification",
    "g/m³",
  ],
  relatedTools: [
    "dew-point-calculator",
    "wet-bulb-calculator",
    "air-changes-per-hour-calculator",
    "vpd-calculator",
  ],
})
