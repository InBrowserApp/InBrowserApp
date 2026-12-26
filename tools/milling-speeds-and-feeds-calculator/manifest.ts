import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["science"],
  icon: "gauge",
  tags: [
    "milling speeds and feeds calculator",
    "CNC router",
    "spindle RPM",
    "feed rate",
    "chip load",
    "end mill",
    "surface speed",
    "SFM",
    "IPM",
    "machining",
  ],
  relatedTools: [
    "bolt-circle-calculator",
    "cad-measurement",
    "metal-weight-calculator",
    "unit-converter",
  ],
})
