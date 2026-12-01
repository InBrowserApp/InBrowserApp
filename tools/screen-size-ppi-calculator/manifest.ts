import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["display-tests"],
  relatedTools: ["device-information", "unit-converter"],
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
