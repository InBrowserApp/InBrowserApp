import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "timer",
  relatedTools: [
    "stopwatch",
    "hookes-law-calculator",
    "kinetic-energy-calculator",
    "unit-converter",
  ],
  tags: [
    "simple pendulum",
    "pendulum length",
    "period of oscillation",
    "pendulum frequency",
    "gravity",
    "small angle approximation",
    "amplitude",
    "physics",
  ],
})
