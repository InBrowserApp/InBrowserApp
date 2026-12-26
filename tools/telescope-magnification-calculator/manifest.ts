import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "telescope",
  tags: [
    "telescope magnification",
    "eyepiece",
    "focal length",
    "Barlow lens",
    "exit pupil",
    "true field of view",
    "astronomy",
  ],
  relatedTools: [
    "moon-phase-calculator",
    "ray-optics-simulator",
    "sunrise-sunset-calculator",
  ],
})
