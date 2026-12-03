import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  secondaryCategories: ["math"],
  relatedGroups: ["display-tests"],
  relatedTools: ["refresh-rate-test", "unit-converter"],
  icon: "monitor",
  tags: [
    "screen size",
    "pixel density",
    "PPI",
    "display dimensions",
    "monitor resolution",
    "aspect ratio",
    "pixel pitch",
  ],
})
