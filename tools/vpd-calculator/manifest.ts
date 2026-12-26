import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "sprout",
  relatedTools: [
    "dew-point-calculator",
    "unit-converter",
    "plant-spacing-calculator",
  ],
  tags: [
    "VPD calculator",
    "vapor pressure deficit",
    "vapour pressure deficit",
    "leaf VPD",
    "air VPD",
    "relative humidity",
    "saturation vapor pressure",
    "greenhouse",
    "kPa",
  ],
})
