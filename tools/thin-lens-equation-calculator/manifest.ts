import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "search",
  tags: [
    "thin lens equation calculator",
    "focal length",
    "image distance",
    "object distance",
    "lens formula",
    "magnification",
    "converging lens",
    "diverging lens",
    "ray diagram",
  ],
  relatedTools: [
    "ray-optics-simulator",
    "focal-length-simulator",
    "telescope-magnification-calculator",
  ],
})
