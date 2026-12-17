import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["audio"],
  relatedGroups: ["unit-conversion"],
  icon: "activity",
  relatedTools: [
    "room-mode-calculator",
    "audio-test-signal-generator",
    "ray-optics-simulator",
    "scientific-notation-converter",
  ],
  tags: [
    "wavelength calculator",
    "frequency to wavelength",
    "wavelength to frequency",
    "wave speed",
    "wave period",
    "speed of light",
    "speed of sound",
    "radio frequency",
    "MHz to meters",
    "acoustics",
  ],
})
