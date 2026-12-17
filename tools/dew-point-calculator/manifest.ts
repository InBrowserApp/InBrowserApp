import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  relatedTools: ["unit-converter", "scientific-calculator"],
  tags: [
    "dew point calculator",
    "dewpoint",
    "relative humidity",
    "air temperature",
    "condensation",
    "window condensation",
    "Magnus formula",
    "surface temperature",
    "Celsius",
    "Fahrenheit",
  ],
})
