import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "gauge",
  tags: [
    "horsepower calculator",
    "torque to horsepower",
    "RPM calculator",
    "shaft power",
    "engine power",
    "electric motor",
    "kW",
    "hp",
    "PS",
    "lb-ft",
    "Newton meters",
  ],
  relatedTools: [
    "torque-calculator",
    "gear-ratio-calculator",
    "unit-converter",
  ],
})
