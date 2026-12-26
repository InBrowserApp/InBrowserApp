import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "sprout",
  tags: [
    "soil calculator",
    "raised garden bed",
    "potting mix",
    "topsoil",
    "planter volume",
    "bags of soil",
    "cubic yards",
  ],
  relatedTools: [
    "volume-calculator",
    "area-calculator",
    "unit-converter",
    "gravel-calculator",
  ],
})
