import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "rc-time-constant-calculator",
    "led-resistor-calculator",
    "resistor-color-code-calculator",
    "ohms-law-calculator",
  ],
  tags: [
    "555 timer",
    "NE555",
    "astable",
    "monostable",
    "duty cycle",
    "pulse width",
    "oscillator frequency",
    "one-shot",
  ],
})
