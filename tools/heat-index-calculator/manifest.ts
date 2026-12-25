import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "sun",
  relatedTools: [
    "dew-point-calculator",
    "wind-chill-calculator",
    "unit-converter",
  ],
  tags: [
    "heat index calculator",
    "apparent temperature",
    "feels like temperature",
    "relative humidity",
    "hot weather",
    "Rothfusz",
    "NWS",
    "Celsius",
    "Fahrenheit",
  ],
})
