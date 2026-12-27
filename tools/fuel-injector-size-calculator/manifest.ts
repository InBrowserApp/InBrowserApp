import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "fuel",
  relatedTools: [
    "horsepower-calculator",
    "engine-displacement-calculator",
    "engine-compression-ratio-calculator",
  ],
  tags: [
    "fuel injector sizing",
    "injector flow rate",
    "injector horsepower",
    "port injection",
    "BSFC",
    "brake specific fuel consumption",
    "injector duty cycle",
    "cc/min",
    "lb/hr",
  ],
})
