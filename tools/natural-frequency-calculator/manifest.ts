import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "activity",
  relatedTools: [
    "hookes-law-calculator",
    "simple-pendulum-calculator",
    "stopwatch",
    "unit-converter",
  ],
  tags: [
    "natural frequency",
    "spring mass system",
    "spring constant",
    "spring rate",
    "angular frequency",
    "period of oscillation",
    "simple harmonic motion",
    "undamped vibration",
    "physics",
  ],
})
