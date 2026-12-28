import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "split",
  relatedTools: [
    "ray-optics-simulator",
    "thin-lens-equation-calculator",
    "wavelength-calculator",
  ],
  tags: [
    "snell's law",
    "refraction",
    "angle of incidence",
    "refractive index",
    "critical angle",
    "total internal reflection",
    "ray diagram",
    "optics",
  ],
})
