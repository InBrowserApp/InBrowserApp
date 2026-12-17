import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wind",
  relatedTools: ["dew-point-calculator", "unit-converter"],
  tags: [
    "wind chill calculator",
    "windchill",
    "feels like temperature",
    "apparent temperature",
    "wind speed",
    "cold weather",
    "NWS",
    "Celsius",
    "Fahrenheit",
    "knots",
  ],
})
