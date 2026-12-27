import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "gauge",
  relatedTools: [
    "linear-interpolation-calculator",
    "ohms-law-calculator",
    "hydrostatic-pressure-calculator",
  ],
  tags: [
    "4-20mA calculator",
    "4 to 20 mA",
    "current loop",
    "mA to percent",
    "process variable",
    "transmitter calibration",
    "analog scaling",
    "PLC",
    "LRV",
    "URV",
  ],
})
