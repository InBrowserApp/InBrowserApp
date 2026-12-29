import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "chart-spline",
  relatedTools: [
    "hookes-law-calculator",
    "simple-pendulum-calculator",
    "stopwatch",
    "unit-converter",
  ],
  tags: [
    "spring mass system",
    "natural frequency",
    "spring constant",
    "spring rate",
    "period of oscillation",
    "angular frequency",
    "simple harmonic motion",
    "stiffness",
    "undamped vibration",
  ],
})
